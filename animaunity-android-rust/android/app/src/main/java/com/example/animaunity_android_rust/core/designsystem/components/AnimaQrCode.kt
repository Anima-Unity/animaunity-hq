package com.example.animaunity_android_rust.core.designsystem.components

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp

/**
 * Renderer QR Code ISO/IEC 18004 (Byte Mode, ECC Level L, Version 1..10) tanpa dependensi eksternal.
 */
@Composable
fun AnimaQrCode(
    content: String,
    modifier: Modifier = Modifier,
    size: Dp = 200.dp
) {
    val matrix = remember(content) { QrEncoder.encode(content) }
    val shape = RoundedCornerShape(16.dp)

    Box(
        modifier = modifier
            .size(size)
            .clip(shape)
            .background(Color.White)
            .border(1.dp, MaterialTheme.colorScheme.outline, shape)
            .padding(14.dp),
        contentAlignment = Alignment.Center
    ) {
        if (matrix != null) {
            Canvas(modifier = Modifier.size(size - 28.dp)) {
                val count = matrix.size
                val cellSize = this.size.width / count.toFloat()
                for (y in 0 until count) {
                    for (x in 0 until count) {
                        if (matrix[y][x]) {
                            drawRect(
                                color = Color(0xFF111418),
                                topLeft = Offset(x * cellSize, y * cellSize),
                                size = Size(cellSize + 0.35f, cellSize + 0.35f)
                            )
                        }
                    }
                }
            }
        }
    }
}

private object QrEncoder {
    private data class VersionSpec(
        val version: Int,
        val totalCodewords: Int,
        val ecCodewordsPerBlock: Int,
        val group1Blocks: Int,
        val group1DataCodewords: Int,
        val group2Blocks: Int,
        val group2DataCodewords: Int,
        val alignments: IntArray
    ) {
        val totalDataCodewords: Int
            get() = group1Blocks * group1DataCodewords + group2Blocks * group2DataCodewords
    }

    // Tabel kapasitas ISO/IEC 18004 Error Correction Level L (Version 1..10)
    private val specs = listOf(
        VersionSpec(1, 26, 7, 1, 19, 0, 0, intArrayOf()),
        VersionSpec(2, 44, 10, 1, 34, 0, 0, intArrayOf(6, 18)),
        VersionSpec(3, 70, 15, 1, 55, 0, 0, intArrayOf(6, 22)),
        VersionSpec(4, 100, 20, 1, 80, 0, 0, intArrayOf(6, 26)),
        VersionSpec(5, 134, 26, 1, 108, 0, 0, intArrayOf(6, 30)),
        VersionSpec(6, 172, 18, 2, 68, 0, 0, intArrayOf(6, 34)),
        VersionSpec(7, 196, 20, 2, 78, 0, 0, intArrayOf(6, 22, 38)),
        VersionSpec(8, 242, 24, 2, 97, 0, 0, intArrayOf(6, 24, 42)),
        VersionSpec(9, 292, 30, 2, 116, 0, 0, intArrayOf(6, 26, 46)),
        VersionSpec(10, 346, 18, 2, 68, 2, 69, intArrayOf(6, 28, 50))
    )

    fun encode(text: String): Array<BooleanArray>? {
        val bytes = text.toByteArray(Charsets.UTF_8)
        val spec = specs.firstOrNull { candidate ->
            val countBits = if (candidate.version <= 9) 8 else 16
            val capacityBytes = (candidate.totalDataCodewords * 8 - 4 - countBits) / 8
            bytes.size <= capacityBytes
        } ?: return null

        val dataCodewords = buildDataCodewords(bytes, spec)
        val finalCodewords = interleaveWithEc(dataCodewords, spec)
        val dim = spec.version * 4 + 17

        var bestMatrix: Array<BooleanArray>? = null
        var bestPenalty = Int.MAX_VALUE

        for (mask in 0..7) {
            val modules = Array(dim) { BooleanArray(dim) }
            val isFunction = Array(dim) { BooleanArray(dim) }

            drawFunctionPatterns(modules, isFunction, spec)
            placeCodewords(modules, isFunction, finalCodewords, mask)
            drawFormatBits(modules, mask)
            if (spec.version >= 7) {
                drawVersionBits(modules, spec.version)
            }

            val penalty = computePenalty(modules)
            if (penalty < bestPenalty) {
                bestPenalty = penalty
                bestMatrix = modules
            }
        }
        return bestMatrix
    }

    private fun buildDataCodewords(bytes: ByteArray, spec: VersionSpec): IntArray {
        val bits = ArrayList<Int>(spec.totalDataCodewords * 8)
        fun appendBits(value: Int, length: Int) {
            for (i in (length - 1) downTo 0) {
                bits.add((value ushr i) and 1)
            }
        }

        appendBits(0b0100, 4) // Byte mode
        val countBits = if (spec.version <= 9) 8 else 16
        appendBits(bytes.size, countBits)
        for (b in bytes) {
            appendBits(b.toInt() and 0xFF, 8)
        }

        val capacityBits = spec.totalDataCodewords * 8
        val terminatorLen = minOf(4, capacityBits - bits.size)
        appendBits(0, terminatorLen)

        while (bits.size % 8 != 0) {
            bits.add(0)
        }

        val result = IntArray(spec.totalDataCodewords)
        var idx = 0
        while (idx * 8 < bits.size) {
            var v = 0
            for (b in 0 until 8) {
                v = (v shl 1) or bits[idx * 8 + b]
            }
            result[idx] = v
            idx++
        }

        var padToggle = true
        while (idx < result.size) {
            result[idx++] = if (padToggle) 0xEC else 0x11
            padToggle = !padToggle
        }
        return result
    }

    private fun interleaveWithEc(data: IntArray, spec: VersionSpec): IntArray {
        val blocks = ArrayList<IntArray>()
        val ecBlocks = ArrayList<IntArray>()
        val divisor = reedSolomonDivisor(spec.ecCodewordsPerBlock)

        var offset = 0
        repeat(spec.group1Blocks) {
            val block = data.copyOfRange(offset, offset + spec.group1DataCodewords)
            offset += spec.group1DataCodewords
            blocks.add(block)
            ecBlocks.add(reedSolomonRemainder(block, divisor))
        }
        repeat(spec.group2Blocks) {
            val block = data.copyOfRange(offset, offset + spec.group2DataCodewords)
            offset += spec.group2DataCodewords
            blocks.add(block)
            ecBlocks.add(reedSolomonRemainder(block, divisor))
        }

        val out = IntArray(spec.totalCodewords)
        var pos = 0
        val maxDataLen = maxOf(spec.group1DataCodewords, spec.group2DataCodewords)
        for (i in 0 until maxDataLen) {
            for (block in blocks) {
                if (i < block.size) out[pos++] = block[i]
            }
        }
        for (i in 0 until spec.ecCodewordsPerBlock) {
            for (ec in ecBlocks) {
                out[pos++] = ec[i]
            }
        }
        return out
    }

    private fun reedSolomonDivisor(degree: Int): IntArray {
        var result = IntArray(degree)
        result[degree - 1] = 1
        var root = 1
        for (i in 0 until degree) {
            for (j in 0 until degree) {
                result[j] = gfMultiply(result[j], root)
                if (j + 1 < degree) {
                    result[j] = result[j] xor result[j + 1]
                }
            }
            root = gfMultiply(root, 0x02)
        }
        return result
    }

    private fun reedSolomonRemainder(data: IntArray, divisor: IntArray): IntArray {
        val result = IntArray(divisor.size)
        for (b in data) {
            val factor = b xor result[0]
            System.arraycopy(result, 1, result, 0, result.size - 1)
            result[result.size - 1] = 0
            for (i in divisor.indices) {
                result[i] = result[i] xor gfMultiply(divisor[i], factor)
            }
        }
        return result
    }

    private fun gfMultiply(x: Int, y: Int): Int {
        var z = 0
        for (i in 7 downTo 0) {
            z = (z shl 1) xor ((z ushr 7) * 0x11D)
            z = z xor (((y ushr i) and 1) * x)
        }
        return z
    }

    private fun drawFunctionPatterns(
        modules: Array<BooleanArray>,
        isFunction: Array<BooleanArray>,
        spec: VersionSpec
    ) {
        val dim = modules.size
        fun setFunc(x: Int, y: Int, dark: Boolean) {
            if (x in 0 until dim && y in 0 until dim) {
                modules[y][x] = dark
                isFunction[y][x] = true
            }
        }

        // Timing patterns
        for (i in 0 until dim) {
            setFunc(6, i, i % 2 == 0)
            setFunc(i, 6, i % 2 == 0)
        }

        // Finder patterns + separators
        fun drawFinder(cx: Int, cy: Int) {
            for (dy in -4..4) {
                for (dx in -4..4) {
                    val dist = maxOf(kotlin.math.abs(dx), kotlin.math.abs(dy))
                    setFunc(cx + dx, cy + dy, dist != 2 && dist != 4)
                }
            }
        }
        drawFinder(3, 3)
        drawFinder(dim - 4, 3)
        drawFinder(3, dim - 4)

        // Alignment patterns
        val coords = spec.alignments
        for (i in coords.indices) {
            for (j in coords.indices) {
                if ((i == 0 && j == 0) ||
                    (i == 0 && j == coords.lastIndex) ||
                    (i == coords.lastIndex && j == 0)
                ) continue
                val cx = coords[i]
                val cy = coords[j]
                for (dy in -2..2) {
                    for (dx in -2..2) {
                        val dist = maxOf(kotlin.math.abs(dx), kotlin.math.abs(dy))
                        setFunc(cx + dx, cy + dy, dist != 1)
                    }
                }
            }
        }

        // Reserve format info areas + dark module
        for (i in 0..8) {
            if (i != 6) {
                setFunc(8, i, false)
                setFunc(i, 8, false)
            }
        }
        for (i in 0..7) {
            setFunc(dim - 1 - i, 8, false)
            setFunc(8, dim - 1 - i, false)
        }
        setFunc(8, dim - 8, true)

        // Reserve version info areas
        if (spec.version >= 7) {
            for (i in 0 until 6) {
                for (j in 0 until 3) {
                    setFunc(dim - 11 + j, i, false)
                    setFunc(i, dim - 11 + j, false)
                }
            }
        }
    }

    private fun placeCodewords(
        modules: Array<BooleanArray>,
        isFunction: Array<BooleanArray>,
        codewords: IntArray,
        mask: Int
    ) {
        val dim = modules.size
        var bitIndex = 0
        val totalBits = codewords.size * 8
        var upward = true
        var right = dim - 1

        while (right >= 1) {
            if (right == 6) right--
            for (vert in 0 until dim) {
                val y = if (upward) dim - 1 - vert else vert
                for (j in 0..1) {
                    val x = right - j
                    if (!isFunction[y][x]) {
                        val bit = if (bitIndex < totalBits) {
                            ((codewords[bitIndex ushr 3] ushr (7 - (bitIndex and 7))) and 1) != 0
                        } else {
                            false
                        }
                        bitIndex++
                        val invert = when (mask) {
                            0 -> (x + y) % 2 == 0
                            1 -> y % 2 == 0
                            2 -> x % 3 == 0
                            3 -> (x + y) % 3 == 0
                            4 -> (x / 3 + y / 2) % 2 == 0
                            5 -> (x * y) % 2 + (x * y) % 3 == 0
                            6 -> ((x * y) % 2 + (x * y) % 3) % 2 == 0
                            else -> ((x + y) % 2 + (x * y) % 3) % 2 == 0
                        }
                        modules[y][x] = bit xor invert
                    }
                }
            }
            upward = !upward
            right -= 2
        }
    }

    private fun drawFormatBits(modules: Array<BooleanArray>, mask: Int) {
        val dim = modules.size
        val data = (0b01 shl 3) or (mask and 0b111)
        var rem = data shl 10
        for (i in 14 downTo 10) {
            if (((rem ushr i) and 1) != 0) rem = rem xor (0x537 shl (i - 10))
        }
        val bits = ((data shl 10) or rem) xor 0x5412

        for (i in 0..5) modules[i][8] = ((bits ushr i) and 1) != 0
        modules[7][8] = ((bits ushr 6) and 1) != 0
        modules[8][8] = ((bits ushr 7) and 1) != 0
        modules[8][7] = ((bits ushr 8) and 1) != 0
        for (i in 9..14) modules[8][14 - i] = ((bits ushr i) and 1) != 0

        for (i in 0..7) modules[8][dim - 1 - i] = ((bits ushr i) and 1) != 0
        for (i in 8..14) modules[dim - 15 + i][8] = ((bits ushr i) and 1) != 0
    }

    private fun drawVersionBits(modules: Array<BooleanArray>, version: Int) {
        val dim = modules.size
        var rem = version shl 12
        for (i in 17 downTo 12) {
            if (((rem ushr i) and 1) != 0) rem = rem xor (0x1F25 shl (i - 12))
        }
        val bits = (version shl 12) or rem

        for (i in 0 until 18) {
            val bit = ((bits ushr i) and 1) != 0
            val a = dim - 11 + (i % 3)
            val b = i / 3
            modules[b][a] = bit
            modules[a][b] = bit
        }
    }

    private fun computePenalty(modules: Array<BooleanArray>): Int {
        val dim = modules.size
        var penalty = 0

        for (y in 0 until dim) {
            var runColor = modules[y][0]
            var runLen = 1
            for (x in 1 until dim) {
                if (modules[y][x] == runColor) {
                    runLen++
                    if (runLen == 5) penalty += 3 else if (runLen > 5) penalty += 1
                } else {
                    runColor = modules[y][x]
                    runLen = 1
                }
            }
        }
        for (x in 0 until dim) {
            var runColor = modules[0][x]
            var runLen = 1
            for (y in 1 until dim) {
                if (modules[y][x] == runColor) {
                    runLen++
                    if (runLen == 5) penalty += 3 else if (runLen > 5) penalty += 1
                } else {
                    runColor = modules[y][x]
                    runLen = 1
                }
            }
        }
        for (y in 0 until (dim - 1)) {
            for (x in 0 until (dim - 1)) {
                val c = modules[y][x]
                if (c == modules[y][x + 1] && c == modules[y + 1][x] && c == modules[y + 1][x + 1]) {
                    penalty += 3
                }
            }
        }
        return penalty
    }
}
