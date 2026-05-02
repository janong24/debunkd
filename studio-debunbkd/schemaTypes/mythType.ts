import {defineField, defineType} from 'sanity'

export const mythType = defineType({
  name: 'myth',
  title: 'Myth Buster',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'The Common Myth',
      type: 'string',
      description: 'The "Old Wives Tale" or false belief (e.g., Breakfast is the most important meal).',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {source: 'title'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Main Category',
      type: 'string',
      options: {
        list: [
          {title: 'Medical & Health', value: 'medical'},
          {title: 'Food & Cooking', value: 'food'},
          {title: 'Nature & Animals', value: 'nature'},
          {title: 'History', value: 'history'},
          {title: 'Parenting & Pregnancy', value: 'parenting'},
        ],
        layout: 'radio',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'intent',
      title: 'Myth Subcategory (The "Why")',
      type: 'string',
      options: {
        list: [
          {title: 'Corporate Greed', value: 'corporate-greed'},
          {title: 'Folklore', value: 'folklore'},
          {title: 'Scientific Oopsie', value: 'scientific-oopsie'},
          {title: 'Scare Tactics', value: 'scare-tactics'},
        ],
      },
    }),
    defineField({
      name: 'truthRating',
      title: 'Truth Rating',
      type: 'number',
      description: '0 = Pure Lie, 100 = Technically True but Misleading',
      validation: (rule) => rule.min(0).max(100),
    }),
    defineField({
      name: 'theMythBody',
      title: 'The Lore',
      type: 'array', 
      of: [{type: 'block'}],
      description: 'Describe the myth and its origins.'
    }),
    defineField({
      name: 'theRealityBody',
      title: 'The Cold Hard Facts',
      type: 'array',
      of: [{type: 'block'}],
      description: 'The scientific or historical proof of why it is wrong.'
    }),
    defineField({
      name: 'mainImage',
      title: 'Featured Image',
      type: 'image',
      options: {hotspot: true},
    }),
    defineField({
      name: 'sources',
      title: 'Scientific Sources',
      type: 'array',
      of: [{type: 'slug'}],
      description: 'Links to PubMed, Mayo Clinic, or historical archives.'
    }),
  ],
})