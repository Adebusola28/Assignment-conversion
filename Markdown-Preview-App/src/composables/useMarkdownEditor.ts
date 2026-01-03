import { ref, watch, onMounted, onUnmounted, type Ref } from 'vue'
import { renderMarkdownSafe } from '@/utils/markdown'
import { loadFromStorage, saveToStorage } from '@/utils/storage'
import { readFileAsText, downloadText } from '@/utils/files'
import { saveMarkdownAPI, loadMarkdownAPI } from '@/utils/api'
import { createEditor, syncEditor } from '@/utils/editor'
import { mdCommands } from '@/utils/editorCommands'
import type { EditorView } from '@codemirror/view'

const DEFAULT_LS_KEY = 'markdown-content'

export interface UseMarkdownEditorOptions {
  initial?: string
  storageKey?: string
}

export function useMarkdownEditor(opts: UseMarkdownEditorOptions = {}) {
  const {
    initial = '# Welcome to Markdown Preview!\n',
    storageKey = DEFAULT_LS_KEY
  } = opts

  // State
  const markdownText = ref('')
  const html = ref('')
  const isLoading = ref(false)
  const showUploadDialog = ref(false)

  // Editor refs
  const editorContainer: Ref<HTMLDivElement | null> = ref(null)
  const viewRef = ref<EditorView | null>(null)

  // Load initial content on mount
  onMounted(() => {
    markdownText.value = loadFromStorage(storageKey, initial)
  })

  // Render markdown to HTML
  watch(markdownText, (newText) => {
    html.value = renderMarkdownSafe(newText)
  }, { immediate: true })

  // Persist to storage on change
  watch(markdownText, (newText) => {
    saveToStorage(storageKey, newText)
  })

  // Mount CodeMirror editor when container is available
  watch(editorContainer, (container) => {
    if (!container || viewRef.value) return

    const view = createEditor(container, markdownText.value, (value: string) => {
      markdownText.value = value
    })
    viewRef.value = view
  })

  // Sync editor when text changes externally
  watch(markdownText, (newText) => {
    const view = viewRef.value
    if (view) syncEditor(view, newText)
  })

  // Cleanup on unmount
  onUnmounted(() => {
    viewRef.value?.destroy()
    viewRef.value = null
  })

  // File upload handler
  const handleFileUpload = async (event: Event) => {
    const target = event.target as HTMLInputElement
    const file = target.files?.[0]
    if (!file || !file.name.endsWith('.md')) return
    const text = await readFileAsText(file)
    markdownText.value = text
    showUploadDialog.value = false
  }

  const handleDownload = () => {
    downloadText('markdown-note.md', markdownText.value)
  }

  const handleSaveToAPI = async () => {
    isLoading.value = true
    try {
      await saveMarkdownAPI(markdownText.value)
      alert('Saved to API! (Demo)')
    } catch (e) {
      console.error(e)
      alert('Error saving to API')
    } finally {
      isLoading.value = false
    }
  }

  const handleLoadFromAPI = async () => {
    isLoading.value = true
    try {
      const text = await loadMarkdownAPI()
      markdownText.value = text
      alert('Loaded from API!')
    } catch (e) {
      console.error(e)
      alert('Error loading from API')
    } finally {
      isLoading.value = false
    }
  }

  // Command helpers
  const run = (fn: (v: EditorView) => void) => {
    const v = viewRef.value
    if (v) fn(v)
  }

  const cmd = {
    bold: () => run(mdCommands.bold),
    italic: () => run(mdCommands.italic),
    code: () => run(mdCommands.code),
    link: () => run(mdCommands.link),
    image: () => run(mdCommands.image),
    h1: () => run(mdCommands.h1),
    h2: () => run(mdCommands.h2),
    quote: () => run(mdCommands.quote),
    ul: () => run(mdCommands.ul),
    ol: () => run(mdCommands.ol),
    codeBlock: () => run(mdCommands.codeBlock),
  }

  return {
    editorContainer,
    markdownText,
    html,
    isLoading,
    showUploadDialog,
    handleFileUpload,
    handleDownload,
    handleSaveToAPI,
    handleLoadFromAPI,
    cmd,
  }
}
