from typing import Protocol


class FileStoragePort(Protocol):
    def save_file(self, *, file_bytes: bytes, filename: str, content_type: str) -> dict:
        """Persist a file and return metadata, e.g., {"file_path": str, "file_size": int, "content_type": str}."""
        ...

    def delete_file(self, *, file_path: str) -> None:
        """Delete a previously stored file by its path."""
        ...
