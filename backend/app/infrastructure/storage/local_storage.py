import os
import uuid
from datetime import datetime
from typing import Dict

from app.core.config import settings


class LocalFileStorageAdapter:
    def __init__(self) -> None:
        self.upload_dir = getattr(settings, "UPLOAD_DIRECTORY", "uploads")
        os.makedirs(self.upload_dir, exist_ok=True)

    def save_file(self, *, file_bytes: bytes, filename: str, content_type: str) -> Dict[str, object]:
        ts = datetime.now().strftime("%Y%m%d%H%M%S")
        unique = f"{ts}_{uuid.uuid4().hex}"
        # preserve extension if present
        _, ext = os.path.splitext(filename or "")
        safe_ext = ext if len(ext) <= 10 else ""
        stored_name = f"{unique}{safe_ext}"
        file_path = os.path.join(self.upload_dir, stored_name)
        with open(file_path, "wb") as f:
            f.write(file_bytes)
        return {
            "file_path": file_path,
            "file_size": len(file_bytes),
            "content_type": content_type,
        }

    def delete_file(self, *, file_path: str) -> None:
        try:
            if file_path and os.path.exists(file_path):
                os.remove(file_path)
        except Exception:
            # Intentionally swallow exceptions to avoid breaking callers during cleanup
            pass
