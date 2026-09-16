import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator, FlatList } from 'react-native';
import { PublicMedicalRecordDto } from '@animaunity/api-client';
import { LucideIcon, Syringe } from 'lucide-react-native';

interface MedicalSummarySectionProps {
  data: PublicMedicalRecordDto[];
  isLoading: boolean;
}

export const MedicalSummarySection = ({ data, isLoading }: MedicalSummarySectionProps) => {
  if (isLoading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="small" color="#4F46E5" />
      </View>
    );
  }

  if (!data || data.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.emptyText}>No public vaccination records available.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Syringe size={20} color="#4F46E5" />
        <Text style={styles.headerText}>Health Summary (Vaccinations)</Text>
      </View>
      <FlatList
        data={data}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.recordItem}>
            <View>
              <Text style={styles.recordType}>{item.type}</Text>
              <Text style={styles.recordDate}>Given: {item.recordDate}</Text>
            </View>
            {item.nextDueDate && (
              <View style={styles.dueDateContainer}>
                <Text style={styles.dueDateLabel}>Next Due:</Text>
                <Text style={styles.dueDateValue}>{item.nextDueDate}</Text>
              </View>
            )}
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    marginVertical: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 8,
  },
  headerText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  recordItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  recordType: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
  },
  recordDate: {
    fontSize: 12,
    color: '#6B7280',
  },
  dueDateContainer: {
    alignItems: 'flex-end',
  },
  dueDateLabel: {
    fontSize: 10,
    color: '#9CA3AF',
    textTransform: 'uppercase',
  },
  dueDateValue: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4F46E5',
  },
  emptyText: {
    textAlign: 'center',
    fontSize: 14,
    color: '#6B7280',
    fontStyle: 'italic',
  },
});
