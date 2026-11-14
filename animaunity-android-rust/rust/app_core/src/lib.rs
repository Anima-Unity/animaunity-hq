uniffi::setup_scaffolding!();

pub mod auth;
pub mod community;
pub mod pets;
pub mod storage;
pub mod user;
pub mod vet;

pub use auth::*;
pub use community::*;
pub use pets::*;
pub use user::*;
pub use vet::*;

#[uniffi::export]
pub fn greet(name: String) -> String {
    format!("Hello, {name}! Rust is running on Android.")
}
