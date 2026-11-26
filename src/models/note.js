const { Schema, model } = require('mongoose');

const noteSchema = new Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 200 },
    content: { type: String, default: '' },
    tags: { type: [String], default: [] },
    attachmentUrl: String,
    owner: String
  },
  { timestamps: true }
);

noteSchema.index({ tags: 1 });
noteSchema.index({ owner: 1, tags: 1 });

module.exports = model('Note', noteSchema);
