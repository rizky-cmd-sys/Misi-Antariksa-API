// models/Misi.js
// Bentuk data misi antariksa dengan Mongoose.
// Mongoose akan menyimpan data ke collection bernama "misis" di Compass.

import mongoose from "mongoose";

const misiSchema = new mongoose.Schema(
  {
    nama: {
      type: String,
      required: [true, "Nama misi wajib diisi"],
      trim: true,
    },
    agensi: {
      type: String,
      required: [true, "Agensi wajib diisi"],
      trim: true,
    },
    // Tahun minimal 1957 karena Sputnik 1 diluncurkan tahun itu
    tahun: {
      type: Number,
      required: [true, "Tahun wajib diisi"],
      min: [1957, "Tahun minimal 1957"],
    },
    status: {
      type: String,
      enum: {
        values: ["aktif", "selesai", "gagal"],
        message: "Status harus aktif, selesai, atau gagal",
      },
      default: "aktif",
    },
    tujuan: {
      type: String,
      trim: true,
    },
    // Array of strings: daftar nama kru di dalam satu dokumen
    kru: {
      type: [String],
      default: [],
    },
  },
  { timestamps: true } // otomatis membuat createdAt dan updatedAt
);

export default mongoose.model("Misi", misiSchema);