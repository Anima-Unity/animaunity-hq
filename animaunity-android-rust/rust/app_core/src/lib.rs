uniffi::setup_scaffolding!();

pub mod auth;
pub mod storage;
pub mod user;

pub use auth::*;
pub use user::*;

#[uniffi::export]
pub fn greet(name: String) -> String {
    format!("Hello, {name}! Rust is running on Android.")
}
