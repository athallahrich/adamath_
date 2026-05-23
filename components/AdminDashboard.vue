<script setup lang="ts">
import { ref, computed } from 'vue'
import { usePortfolioStore } from '~/stores/portfolio'

const portfolioStore = usePortfolioStore()
const activeTab = ref('hero')
const editLang = ref('en')

const currentData = computed(() => {
  if (!portfolioStore.portfolioData) return null
  return portfolioStore.portfolioData[editLang.value]
})

const tabs = [
  { id: 'hero', label: 'General / Hero' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' }
]

const addSkillItem = (category: string) => {
  if (currentData.value.skills.items[category]) {
    currentData.value.skills.items[category].push({ name: '', icon: '' })
  }
}

const removeSkillItem = (category: string, index: number) => {
  currentData.value.skills.items[category].splice(index, 1)
}

const addProject = () => {
  currentData.value.projects.items.push({
    title: '',
    description: '',
    tech: [],
    type: ''
  })
}

const removeProject = (index: number) => {
  currentData.value.projects.items.splice(index, 1)
}

const addExperience = () => {
  currentData.value.experience.items.push({
    company: '',
    role: '',
    period: '',
    description: '',
    achievements: []
  })
}

const removeExperience = (index: number) => {
  currentData.value.experience.items.splice(index, 1)
}

const addContactLink = () => {
  if (!currentData.value.contact.links) currentData.value.contact.links = []
  currentData.value.contact.links.push({ name: '', url: '', icon: '' })
}

const removeContactLink = (index: number) => {
  currentData.value.contact.links.splice(index, 1)
}
</script>

<template>
  <div v-if="portfolioStore.isAdminOpen" class="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
    <div class="bg-gray-900 w-full max-w-5xl h-[90vh] rounded-2xl flex flex-col overflow-hidden shadow-2xl border border-white/10">
      
      <!-- Header -->
      <div class="p-4 border-b border-white/10 flex flex-wrap gap-4 justify-between items-center bg-gray-800">
        <h2 class="text-xl font-bold text-white flex items-center gap-2">
          <span>⚙️</span> Admin Dashboard
        </h2>
        <div class="flex items-center gap-3">
          <select v-model="editLang" class="bg-gray-900 text-white rounded px-3 py-1.5 border border-white/20 outline-none focus:border-indigo-500">
            <option value="en">English</option>
            <option value="id">Indonesian</option>
          </select>
          <button @click="portfolioStore.saveData()" class="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-1.5 rounded transition-colors font-medium">
            Save Changes
          </button>
          <button @click="portfolioStore.toggleAdmin()" class="bg-gray-700 hover:bg-gray-600 text-white px-4 py-1.5 rounded transition-colors">
            Close
          </button>
        </div>
      </div>

      <!-- Main Content -->
      <div class="flex flex-1 overflow-hidden" v-if="currentData">
        
        <!-- Sidebar Tabs -->
        <div class="w-48 bg-gray-800 border-r border-white/5 flex flex-col">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            @click="activeTab = tab.id"
            class="px-4 py-3 text-left transition-colors border-l-2"
            :class="activeTab === tab.id ? 'border-indigo-500 bg-indigo-500/10 text-indigo-400' : 'border-transparent text-gray-400 hover:bg-white/5 hover:text-white'"
          >
            {{ tab.label }}
          </button>
        </div>

        <!-- Scrollable Content Area -->
        <div class="flex-1 overflow-y-auto p-6 text-gray-200">
          
          <!-- Hero Section -->
          <div v-if="activeTab === 'hero'" class="space-y-4">
            <h3 class="text-lg font-bold border-b border-white/10 pb-2 mb-4">General / Hero</h3>
            <div>
              <label class="block text-sm text-gray-400 mb-1">Name</label>
              <input v-model="currentData.hero.name" type="text" class="w-full bg-gray-800 border border-white/10 rounded px-3 py-2 text-white" />
            </div>
            <div>
              <label class="block text-sm text-gray-400 mb-1">Greeting</label>
              <input v-model="currentData.hero.greeting" type="text" class="w-full bg-gray-800 border border-white/10 rounded px-3 py-2 text-white" />
            </div>
            <div>
              <label class="block text-sm text-gray-400 mb-1">Description</label>
              <textarea v-model="currentData.hero.description" rows="4" class="w-full bg-gray-800 border border-white/10 rounded px-3 py-2 text-white"></textarea>
            </div>
          </div>

          <!-- Skills Section -->
          <div v-if="activeTab === 'skills'" class="space-y-6">
            <h3 class="text-lg font-bold border-b border-white/10 pb-2 mb-4">Skills</h3>
            <div v-for="(categoryName, categoryKey) in currentData.skills.categories" :key="categoryKey" class="bg-gray-800/50 p-4 rounded-xl border border-white/5">
              <div class="flex justify-between items-center mb-4">
                <h4 class="font-semibold text-white">{{ categoryName }}</h4>
                <button @click="addSkillItem(categoryKey)" class="text-xs bg-indigo-600 hover:bg-indigo-500 px-2 py-1 rounded text-white">+ Add Item</button>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div v-for="(item, idx) in currentData.skills.items[categoryKey]" :key="idx" class="flex gap-2">
                  <input v-model="item.icon" type="text" placeholder="Icon (e.g. ⚡)" class="w-16 bg-gray-900 border border-white/10 rounded px-2 py-1 text-white text-center" />
                  <input v-model="item.name" type="text" placeholder="Skill Name" class="flex-1 bg-gray-900 border border-white/10 rounded px-2 py-1 text-white" />
                  <button @click="removeSkillItem(categoryKey, idx)" class="bg-red-900/50 hover:bg-red-600 text-red-200 px-2 rounded">✕</button>
                </div>
              </div>
            </div>
          </div>

          <!-- Projects Section -->
          <div v-if="activeTab === 'projects'" class="space-y-6">
            <div class="flex justify-between items-center border-b border-white/10 pb-2 mb-4">
              <h3 class="text-lg font-bold">Projects</h3>
              <button @click="addProject()" class="text-xs bg-indigo-600 hover:bg-indigo-500 px-3 py-1.5 rounded text-white">+ Add Project</button>
            </div>
            
            <div v-for="(project, idx) in currentData.projects.items" :key="idx" class="bg-gray-800/50 p-4 rounded-xl border border-white/5 space-y-3 relative">
              <button @click="removeProject(idx)" class="absolute top-4 right-4 text-red-400 hover:text-red-300">Remove</button>
              <div>
                <label class="block text-xs text-gray-400 mb-1">Title</label>
                <input v-model="project.title" type="text" class="w-full bg-gray-900 border border-white/10 rounded px-3 py-1.5 text-white" />
              </div>
              <div>
                <label class="block text-xs text-gray-400 mb-1">Description</label>
                <textarea v-model="project.description" rows="2" class="w-full bg-gray-900 border border-white/10 rounded px-3 py-1.5 text-white"></textarea>
              </div>
              <div class="flex gap-4">
                <div class="flex-1">
                  <label class="block text-xs text-gray-400 mb-1">Type (e.g. Web Application)</label>
                  <input v-model="project.type" type="text" class="w-full bg-gray-900 border border-white/10 rounded px-3 py-1.5 text-white" />
                </div>
                <div class="flex-1">
                  <label class="block text-xs text-gray-400 mb-1">Tech Stack (comma separated)</label>
                  <input :value="project.tech.join(', ')" @input="e => project.tech = (e.target as HTMLInputElement).value.split(',').map(s => s.trim())" type="text" class="w-full bg-gray-900 border border-white/10 rounded px-3 py-1.5 text-white" />
                </div>
              </div>
            </div>
          </div>

          <!-- Experience Section -->
          <div v-if="activeTab === 'experience'" class="space-y-6">
            <div class="flex justify-between items-center border-b border-white/10 pb-2 mb-4">
              <h3 class="text-lg font-bold">Experience</h3>
              <button @click="addExperience()" class="text-xs bg-indigo-600 hover:bg-indigo-500 px-3 py-1.5 rounded text-white">+ Add Experience</button>
            </div>
            
            <div v-for="(exp, idx) in currentData.experience.items" :key="idx" class="bg-gray-800/50 p-4 rounded-xl border border-white/5 space-y-3 relative">
              <button @click="removeExperience(idx)" class="absolute top-4 right-4 text-red-400 hover:text-red-300">Remove</button>
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs text-gray-400 mb-1">Company</label>
                  <input v-model="exp.company" type="text" class="w-full bg-gray-900 border border-white/10 rounded px-3 py-1.5 text-white" />
                </div>
                <div>
                  <label class="block text-xs text-gray-400 mb-1">Role</label>
                  <input v-model="exp.role" type="text" class="w-full bg-gray-900 border border-white/10 rounded px-3 py-1.5 text-white" />
                </div>
              </div>
              <div>
                <label class="block text-xs text-gray-400 mb-1">Period</label>
                <input v-model="exp.period" type="text" class="w-full bg-gray-900 border border-white/10 rounded px-3 py-1.5 text-white" />
              </div>
              <div>
                <label class="block text-xs text-gray-400 mb-1">Description</label>
                <textarea v-model="exp.description" rows="2" class="w-full bg-gray-900 border border-white/10 rounded px-3 py-1.5 text-white"></textarea>
              </div>
            </div>
          </div>

          <!-- Contact Section -->
          <div v-if="activeTab === 'contact'" class="space-y-6">
            <h3 class="text-lg font-bold border-b border-white/10 pb-2 mb-4">Contact Info</h3>
            <div>
              <label class="block text-sm text-gray-400 mb-1">Email Label</label>
              <input v-model="currentData.contact.email" type="text" class="w-full bg-gray-800 border border-white/10 rounded px-3 py-2 text-white" />
            </div>
            
            <!-- We could have editable links if the user adds them. Assuming simple structure for now -->
            <div class="mt-6">
              <div class="flex justify-between items-center mb-2">
                <label class="block text-sm text-gray-400">Social Links</label>
                <button @click="addContactLink()" class="text-xs bg-indigo-600 hover:bg-indigo-500 px-2 py-1 rounded text-white">+ Add Link</button>
              </div>
              <div class="space-y-2">
                <div v-for="(link, idx) in currentData.contact.links" :key="idx" class="flex gap-2">
                  <input v-model="link.name" type="text" placeholder="Name" class="w-1/4 bg-gray-800 border border-white/10 rounded px-2 py-1 text-white" />
                  <input v-model="link.url" type="text" placeholder="URL" class="flex-1 bg-gray-800 border border-white/10 rounded px-2 py-1 text-white" />
                  <button @click="removeContactLink(idx)" class="bg-red-900/50 hover:bg-red-600 text-red-200 px-3 rounded">✕</button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
      
    </div>
  </div>
</template>
