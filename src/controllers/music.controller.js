const musicModel = require('../models/music.models');
const albumModel = require('../models/album.model');
const { uploadFile } = require('../services/storage.service');

async function createMusic(req, res) {
    try {
        const { title } = req.body;
        const file = req.file;

        if (!file) {
            return res.status(400).json({ message: "Audio file is required" });
        }

        const result = await uploadFile(file.buffer.toString('base64'));

        const music = await musicModel.create({
            uri: result.url,
            title,
            artist: req.user.id
        });

        res.status(201).json({
            message: "Music created successfully",
            music: {
                id: music._id,
                uri: music.uri,
                title: music.title,
                artist: music.artist,
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Failed to create music", error: error.message });
    }
}

async function createAlbum(req, res) {
    try {
        const { title, musics } = req.body;

        const album = await albumModel.create({
            title,
            artist: req.user.id,
            musics: musics
        });

        res.status(201).json({
            message: "Album created successfully",
            album: {
                id: album._id,
                title: album.title,
                artist: album.artist,
                musics: album.musics
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Failed to create album", error: error.message });
    }
}


async function getAllMusic(req, res) {
 
    const musics = await musicModel
        .find()
        .skip(1)
        .limit(10)
        .populate('artist', 'name email');

    res.status(200).json({
        message: "All music fetched successfully",
        musics
    });
}


async function getAllAlbums(req, res) {
    const albums = await albumModel.find().select("titel arists").populate('artist', 'name email');

    res.status(200).json({
        message: "All albums fetched successfully",
        albums
    });
}


async function getAllAlbumById(req, res) {
    const albumId = req.params.albumId;

    const album = await albumModel.findById(albumId).populate('artist', 'name email').populate('musics');

    return res.status(200).json({
        message: "Album fetched successfully",
        album
    });
}

module.exports = { createMusic, createAlbum , getAllMusic, getAllAlbums, getAllAlbumById };