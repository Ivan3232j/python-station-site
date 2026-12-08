"""Учебная замена Pillow для браузерного тренажёра."""

class _Image:
    def __init__(self, source):
        self.source = str(source)
        self.size = (800, 600)

    def thumbnail(self, size):
        self.size = size

class Image:
    @staticmethod
    def open(stream):
        return _Image(stream.getvalue())

class ImageTk:
    @staticmethod
    def PhotoImage(image):
        return image.source
