import heic2any from "heic2any";

export async function convertHeicToJpeg(file) {
  if (!file) return;
  const isHeic =
    file.type === "image/heic" ||
    file.name.toLowerCase().endsWith(".heic") ||
    file.name.toLowerCase().endsWith(".heif");
  const start = performance.now();
  if (!isHeic) {
    return file;
  }

  try {
    const convertedBlob = await heic2any({
      blob: file,
      toType: "image/jpeg",
      quality: 1,
    });

    const newFile = new File(
      [convertedBlob],
      file.name.replace(/\.[^/.]+$/, ".jpg"),
      {
        type: "image/jpeg",
      }
    );
    const end = performance.now();
    // console.log(`Async operation took ${(end - start)/1000} s`);

    return newFile;
  } catch (error) {
    console.error("HEIC conversion failed:", error);
    return file;
  }
}
