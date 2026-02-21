/**
 * PROJECT: LinkedIn Content Formatter V2.0
 * FILE: content.js
 * UPDATE: Optimized for Quill.js compatibility to ensure 'Post' button activation.
 */

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "push_replace_text" || request.action === "insert_text") {
    
    // 1. Target the Quill editor
    const editor = document.querySelector('.ql-editor');
    
    if (editor) {
      // 2. Clear and Focus
      // We focus first to ensure the command targets the right element
      editor.focus();

      // 3. Select All and Overwrite
      // document.execCommand is the only method Quill.js consistently accepts 
      // as a 'user' input to update its internal state.
      document.execCommand('selectAll', false, null);
      document.execCommand('insertText', false, request.text);

      // 4. Force LinkedIn UI Refresh
      // Dispatching 'input' ensures the 'Post' button turns blue.
      const inputEvent = new Event('input', { bubbles: true });
      editor.dispatchEvent(inputEvent);
      
      sendResponse({ status: "success" });
    } else {
      console.warn("Formatter: No active LinkedIn editor found.");
      sendResponse({ status: "not_found" });
    }
  }
  return true; 
});