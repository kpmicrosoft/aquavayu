export default {
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    { name: 'siteTitle', title: 'Site Title', type: 'string' },
    { name: 'description', title: 'Description', type: 'text' },
    { name: 'logo', title: 'Logo', type: 'image' },
    { name: 'social', title: 'Social Links', type: 'array', of: [{ type: 'object', fields: [
      { name: 'title', title: 'Title', type: 'string' },
      { name: 'url', title: 'URL', type: 'url' }
    ] }] }
  ]
}
