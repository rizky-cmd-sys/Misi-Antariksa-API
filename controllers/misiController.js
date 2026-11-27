// controllers/misiController.js
// Logika setiap endpoint: membaca request, memanggil model, lalu mengirim response.

import Misi from "../models/Misi.js"; 

// Helper: menentukan status code untuk error
const handleError = (res, error) => {
  // Input tidak sesuai aturan skema (misalnya status salah atau tahun kurang dari 1957)
  if (error.name === "ValidationError") {
    return res.status(400).json({ success: false, message: error.message });
  }
  // ID tidak berbentuk ObjectId yang valid
  if (error.name === "CastError") {
    return res.status(400).json({ success: false, message: "ID tidak valid" });
  }
  // Error lain dari server atau database
  return res.status(500).json({ success: false, message: "Terjadi kesalahan pada server" });
};

// ===== CREATE =====
export const createMisi = async (req, res) => {
  try {
    const misi = await Misi.create(req.body);
    res.status(201).json({
      success: true,
      message: "Misi berhasil ditambahkan",
      data: misi,
    });
  } catch (error) {
    handleError(res, error);
  }
};

// ===== READ ALL (dengan query parameter) =====
// Contoh: /api/misi?status=aktif,selesai&agensi=NASA&tahunMin=2000&sort=-tahun
export const getAllMisi = async (req, res) => {
  try {
    const { status, agensi, tahunMin, sort } = req.query;
    const filter = {};

    if (status) {
      // Operator $in: cocok dengan salah satu nilai dalam daftar
      filter.status = { $in: status.split(",") };
    }

    if (agensi) {
      filter.agensi = agensi;
    }

    if (tahunMin) {
      const tahun = Number(tahunMin);
      if (Number.isNaN(tahun)) {
        return res.status(400).json({ success: false, message: "tahunMin harus berupa angka" });
      }
      // Operator $gte: tahun sama dengan atau lebih dari nilai ini
      filter.tahun = { $gte: tahun };
    }

    const sortMap = {
      tahun: { tahun: 1 },
      "-tahun": { tahun: -1 },
      nama: { nama: 1 },
    };

    const misi = await Misi.find(filter).sort(sortMap[sort] || { createdAt: -1 });

    res.status(200).json({
      success: true,
      message: "Daftar misi berhasil diambil",
      total: misi.length,
      data: misi,
    });
  } catch (error) {
    handleError(res, error);
  }
};

// ===== READ ONE (path parameter) =====
export const getMisiById = async (req, res) => {
  try {
    const misi = await Misi.findById(req.params.id);

    if (!misi) {
      return res.status(404).json({ success: false, message: "Misi tidak ditemukan" });
    }

    res.status(200).json({
      success: true,
      message: "Misi berhasil diambil",
      data: misi,
    });
  } catch (error) {
    handleError(res, error);
  }
};

// ===== UPDATE =====
export const updateMisi = async (req, res) => {
  try {
    // new: true mengembalikan data setelah diubah
    // runValidators: true memastikan aturan skema tetap dicek saat update
    const misi = await Misi.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!misi) {
      return res.status(404).json({ success: false, message: "Misi tidak ditemukan" });
    }

    res.status(200).json({
      success: true,
      message: "Misi berhasil diperbarui",
      data: misi,
    });
  } catch (error) {
    handleError(res, error);
  }
};

// ===== DELETE =====
export const deleteMisi = async (req, res) => {
  try {
    const misi = await Misi.findByIdAndDelete(req.params.id);

    if (!misi) {
      return res.status(404).json({ success: false, message: "Misi tidak ditemukan" });
    }

    res.status(200).json({
      success: true,
      message: "Misi berhasil dihapus",
      data: misi,
    });
  } catch (error) {
    handleError(res, error);
  }
};