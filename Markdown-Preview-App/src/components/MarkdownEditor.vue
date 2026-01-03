<script setup lang="ts">
import { ref } from 'vue'
import {
  Download, Upload, Save, CloudDownload,
  Bold, Italic, Link as LinkIcon, Image as ImageIcon,
  Quote, List, ListOrdered, Heading1, Heading2, Code, Braces
} from 'lucide-vue-next'
import Button from '@/components/ui/Button.vue'
import Dialog from '@/components/ui/Dialog.vue'
import { useMarkdownEditor } from '@/composables/useMarkdownEditor'

const {
  editorContainer,
  html,
  isLoading,
  showUploadDialog,
  handleFileUpload,
  handleDownload,
  handleSaveToAPI,
  handleLoadFromAPI,
  cmd,
} = useMarkdownEditor({
  initial: `# Welcome to Markdown Preview!

## Features
- **Real-time** editing
- *Italic* and **bold** text
- [Links](https://vuejs.org)
- Lists:
  - Item 1
  - Item 2
- \`Inline code\`
\`\`\`js
console.log('Hello World!');
\`\`\`

![Image](https://placehold.co/150x150/png)`,
})

// Mobile pane state
const pane = ref<'editor' | 'preview'>('editor')
</script>

<template>
  <main class="container mx-auto p-4 max-w-7xl" role="main" aria-label="Markdown Editor">
    <!-- Header / Toolbar -->
    <header class="sticky top-0 z-10 bg-background/80 backdrop-blur flex flex-wrap gap-2 justify-between items-center mb-4 py-2">
      <h1 class="text-3xl font-bold">Markdown Preview</h1>

      <div class="flex flex-wrap gap-2">
        <!-- Upload Dialog -->
        <Dialog v-model:open="showUploadDialog">
          <template #trigger>
            <Button variant="outline" aria-label="Upload Markdown file">
              <Upload class="w-4 h-4 mr-2" />
              Upload
            </Button>
          </template>
          <input
            class="block w-full"
            type="file"
            accept=".md"
            @change="handleFileUpload"
            aria-label="Choose a Markdown (.md) file"
          />
        </Dialog>

        <Button @click="handleDownload" aria-label="Download Markdown file">
          <Download class="w-4 h-4 mr-2" />
          Download
        </Button>

        <Button @click="handleSaveToAPI" :disabled="isLoading" aria-label="Save to API">
          <Save class="w-4 h-4 mr-2" />
          {{ isLoading ? 'Saving...' : 'Save' }}
        </Button>

        <Button @click="handleLoadFromAPI" :disabled="isLoading" aria-label="Load from API">
          <CloudDownload class="w-4 h-4 mr-2" />
          {{ isLoading ? 'Loading...' : 'Load' }}
        </Button>
      </div>
    </header>

    <!-- Mobile tabs -->
    <div class="md:hidden mb-3 inline-flex gap-2" role="tablist" aria-label="Editor/Preview">
      <Button
        :variant="pane === 'editor' ? 'default' : 'outline'"
        role="tab"
        :aria-selected="pane === 'editor'"
        @click="pane = 'editor'"
      >
        Editor
      </Button>
      <Button
        :variant="pane === 'preview' ? 'default' : 'outline'"
        role="tab"
        :aria-selected="pane === 'preview'"
        @click="pane = 'preview'"
      >
        Preview
      </Button>
    </div>

    <!-- Layout -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 md:h-[70vh]">
      <!-- Editor pane -->
      <section
        :class="[pane === 'editor' ? 'block' : 'hidden', 'md:block space-y-2']"
        aria-labelledby="editor-heading"
      >
        <h2 id="editor-heading" class="sr-only">Editor</h2>

        <!-- Toolbar -->
        <div class="flex flex-wrap items-center gap-1.5 rounded-lg border bg-card p-2">
          <Button size="icon" variant="ghost" title="Bold" aria-label="Bold" @click="cmd.bold">
            <Bold class="w-4 h-4" />
          </Button>
          <Button size="icon" variant="ghost" title="Italic" aria-label="Italic" @click="cmd.italic">
            <Italic class="w-4 h-4" />
          </Button>
          <Button size="icon" variant="ghost" title="Inline code" aria-label="Inline code" @click="cmd.code">
            <Code class="w-4 h-4" />
          </Button>
          <span class="mx-1 text-muted-foreground">|</span>
          <Button size="icon" variant="ghost" title="Heading 1" aria-label="Heading 1" @click="cmd.h1">
            <Heading1 class="w-4 h-4" />
          </Button>
          <Button size="icon" variant="ghost" title="Heading 2" aria-label="Heading 2" @click="cmd.h2">
            <Heading2 class="w-4 h-4" />
          </Button>
          <span class="mx-1 text-muted-foreground">|</span>
          <Button size="icon" variant="ghost" title="Bulleted list" aria-label="Bulleted list" @click="cmd.ul">
            <List class="w-4 h-4" />
          </Button>
          <Button size="icon" variant="ghost" title="Numbered list" aria-label="Numbered list" @click="cmd.ol">
            <ListOrdered class="w-4 h-4" />
          </Button>
          <Button size="icon" variant="ghost" title="Quote" aria-label="Quote" @click="cmd.quote">
            <Quote class="w-4 h-4" />
          </Button>
          <Button size="icon" variant="ghost" title="Code block" aria-label="Code block" @click="cmd.codeBlock">
            <Braces class="w-4 h-4" />
          </Button>
          <span class="mx-1 text-muted-foreground">|</span>
          <Button size="icon" variant="ghost" title="Link" aria-label="Insert link" @click="cmd.link">
            <LinkIcon class="w-4 h-4" />
          </Button>
          <Button size="icon" variant="ghost" title="Image" aria-label="Insert image" @click="cmd.image">
            <ImageIcon class="w-4 h-4" />
          </Button>
        </div>

        <div
          ref="editorContainer"
          class="h-[45vh] md:h-full border rounded-lg overflow-hidden"
        />
      </section>

      <!-- Preview pane -->
      <section
        :class="[pane === 'preview' ? 'block' : 'hidden', 'md:block space-y-2']"
        aria-labelledby="preview-heading"
      >
        <h2 id="preview-heading" class="text-xl font-semibold">Preview</h2>

        <article
          class="preview-card"
          v-html="html"
          aria-label="Markdown preview"
          role="article"
        />

        <div v-if="isLoading" class="text-center">Loading...</div>
      </section>
    </div>
  </main>
</template>
