import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide product name'],
      trim: true
    },
    description: {
      type: String,
      required: [true, 'Please provide product description']
    },
    category: {
      type: String,
      enum: ['Men', 'Women', 'Kids'],
      required: [true, 'Please select a category']
    },
    price: {
      type: Number,
      required: [true, 'Please provide price'],
      min: 0
    },
    sizes: {
      type: [String],
      enum: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
      default: ['M', 'L']
    },
    stock: {
      type: Number,
      required: [true, 'Please provide stock quantity'],
      min: 0
    },
    images: {
      type: [
        {
          url: String,
          publicId: String // For Cloudinary
        }
      ],
      validate: [
        function(v) { return v.length > 0; },
        'At least one image is required'
      ]
    },
    rating: {
      type: Number,
      min: 0,
      max: 5,
      default: 0
    },
    numReviews: {
      type: Number,
      default: 0
    },
    featured: {
      type: Boolean,
      default: false
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    }
  },
  { timestamps: true }
);

// Index for search
productSchema.index({ name: 'text', description: 'text', category: 'text' });

export default mongoose.model('Product', productSchema);
