import { create } from 'zustand'

const useJobStore = create((set) => ({
  jobs: [
    {
      id: 1,
      title: 'UI/UX Designer',
      company: 'Google',
      location: 'California, USA',
      type: 'Full-time',
      salary: '$120k - $150k',
      logo: 'https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png',
      posted: '2 days ago',
      category: 'Design',
      remote: true
    },
    {
      id: 2,
      title: 'Full Stack Developer',
      company: 'Meta',
      location: 'Remote',
      type: 'Full-time',
      salary: '$140k - $180k',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Meta_Platforms_Inc._logo.svg/200px-Meta_Platforms_Inc._logo.svg.png',
      posted: '5 hours ago',
      category: 'Development',
      remote: true
    },
    {
      id: 3,
      title: 'Product Manager',
      company: 'Amazon',
      location: 'Seattle, WA',
      type: 'Part-time',
      salary: '$110k - $130k',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/1024px-Amazon_logo.svg.png',
      posted: '1 week ago',
      category: 'Management',
      remote: false
    },
    {
      id: 4,
      title: 'Graphic Designer',
      company: 'Adobe',
      location: 'San Jose, CA',
      type: 'Full-time',
      salary: '$90k - $110k',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Adobe_Inc._logo.svg/1200px-Adobe_Inc._logo.svg.png',
      posted: '3 days ago',
      category: 'Design',
      remote: false
    }
  ],
  filters: {
    category: 'All',
    type: 'All',
    search: ''
  },
  savedJobs: [],
  setFilter: (key, value) => set((state) => ({
    filters: { ...state.filters, [key]: value }
  })),
  toggleSaveJob: (job) => set((state) => {
    const isSaved = state.savedJobs.find(j => j.id === job.id);
    if (isSaved) {
      return { savedJobs: state.savedJobs.filter(j => j.id !== job.id) };
    }
    return { savedJobs: [...state.savedJobs, job] };
  })
}))

export default useJobStore
