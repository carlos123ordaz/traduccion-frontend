#[tauri::command]
fn open_downloads_folder() -> Result<(), String> {
    let downloads_path = match dirs::download_dir() {
        Some(path) => path,
        None => return Err("No se pudo obtener la carpeta de descargas".to_string()),
    };

    #[cfg(target_os = "windows")]
    {
        std::process::Command::new("explorer")
            .arg(downloads_path)
            .spawn()
            .map_err(|e| e.to_string())?;
    }

    #[cfg(target_os = "macos")]
    {
        std::process::Command::new("open")
            .arg(downloads_path)
            .spawn()
            .map_err(|e| e.to_string())?;
    }

    #[cfg(target_os = "linux")]
    {
        std::process::Command::new("xdg-open")
            .arg(downloads_path)
            .spawn()
            .map_err(|e| e.to_string())?;
    }

    Ok(())
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_shell::init())
        .invoke_handler(tauri::generate_handler![open_downloads_folder])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
