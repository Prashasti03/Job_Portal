import multer from 'multer'

const storage = multer.memoryStorage()
export const singleUpload = multer({storage}).single("file")

// use this singleUpload everywhere where we have used the functionality of profile photo upload, like in user.route.js 3:55:00 of video