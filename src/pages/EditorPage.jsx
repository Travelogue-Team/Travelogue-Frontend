import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import Underline from '@tiptap/extension-underline';
import TextAlign from '@tiptap/extension-text-align';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import ButtonGroup from 'react-bootstrap/ButtonGroup';
import Form from 'react-bootstrap/Form';
import { useState } from 'react';
import { BubbleMenu, FloatingMenu } from '@tiptap/react/menus';

const MenuBar = ({ editor }) => {
  if (!editor) {
    return null;
  }

  const buttonVariant = (isActive) => (isActive ? 'primary' : 'outline-secondary');

  return (
    <div className="border-bottom p-2 bg-light">
      <ButtonGroup size="sm" className="me-2">
        <Button
          variant={buttonVariant(editor.isActive('bold'))}
          onClick={() => editor.chain().focus().toggleBold().run()}
          disabled={!editor.can().chain().focus().toggleBold().run()}
          title="Bold"
        >
          <i className="bi bi-type-bold"></i>
        </Button>
        <Button
          variant={buttonVariant(editor.isActive('italic'))}
          onClick={() => editor.chain().focus().toggleItalic().run()}
          disabled={!editor.can().chain().focus().toggleItalic().run()}
          title="Italic"
        >
          <i className="bi bi-type-italic"></i>
        </Button>
        <Button
          variant={buttonVariant(editor.isActive('underline'))}
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          disabled={!editor.can().chain().focus().toggleUnderline().run()}
          title="Underline"
        >
          <i className="bi bi-type-underline"></i>
        </Button>
        <Button
          variant={buttonVariant(editor.isActive('strike'))}
          onClick={() => editor.chain().focus().toggleStrike().run()}
          disabled={!editor.can().chain().focus().toggleStrike().run()}
          title="Strikethrough"
        >
          <i className="bi bi-type-strikethrough"></i>
        </Button>
      </ButtonGroup>

      <ButtonGroup size="sm" className="me-2">
        <Button
          variant={buttonVariant(editor.isActive('heading', { level: 1 }))}
          onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
          title="Heading 1"
        >
          <i className="bi bi-type-h1"></i>
        </Button>
        <Button
          variant={buttonVariant(editor.isActive('heading', { level: 2 }))}
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          title="Heading 2"
        >
          <i className="bi bi-type-h2"></i>
        </Button>
        <Button
          variant={buttonVariant(editor.isActive('heading', { level: 3 }))}
          onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
          title="Heading 3"
        >
          <i className="bi bi-type-h3"></i>
        </Button>
      </ButtonGroup>

      <ButtonGroup size="sm" className="me-2">
        <Button
          variant={buttonVariant(editor.isActive('bulletList'))}
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          title="Bullet List"
        >
          <i className="bi bi-list-ul"></i>
        </Button>
        <Button
          variant={buttonVariant(editor.isActive('orderedList'))}
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          title="Ordered List"
        >
          <i className="bi bi-list-ol"></i>
        </Button>
      </ButtonGroup>

      <ButtonGroup size="sm" className="me-2">
        <Button
          variant={buttonVariant(editor.isActive({ textAlign: 'left' }))}
          onClick={() => editor.chain().focus().setTextAlign('left').run()}
          title="Align Left"
        >
          <i className="bi bi-text-left"></i>
        </Button>
        <Button
          variant={buttonVariant(editor.isActive({ textAlign: 'center' }))}
          onClick={() => editor.chain().focus().setTextAlign('center').run()}
          title="Align Center"
        >
          <i className="bi bi-text-center"></i>
        </Button>
        <Button
          variant={buttonVariant(editor.isActive({ textAlign: 'right' }))}
          onClick={() => editor.chain().focus().setTextAlign('right').run()}
          title="Align Right"
        >
          <i className="bi bi-text-right"></i>
        </Button>
      </ButtonGroup>

      <ButtonGroup size="sm">
        <Button
          variant="outline-secondary"
          onClick={() => editor.chain().focus().undo().run()}
          disabled={!editor.can().chain().focus().undo().run()}
          title="Undo"
        >
          <i className="bi bi-arrow-counterclockwise"></i>
        </Button>
        <Button
          variant="outline-secondary"
          onClick={() => editor.chain().focus().redo().run()}
          disabled={!editor.can().chain().focus().redo().run()}
          title="Redo"
        >
          <i className="bi bi-arrow-clockwise"></i>
        </Button>
      </ButtonGroup>
    </div>
  );
};

function EditorPage() {
  const [title, setTitle] = useState('Untitled Document');
  const [lastSaved, setLastSaved] = useState(null);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      TextAlign.configure({
        types: ['heading', 'paragraph'],
      }),
      Placeholder.configure({
        placeholder: 'Start typing your content here...',
      }),
    ],
    content: `
      <h2>Welcome to the Rich Text Editor</h2>
      <p>This is a <strong>Tiptap</strong> editor with <em>StarterKit</em> extensions.</p>
      <ul>
        <li>Create <strong>bold</strong> and <em>italic</em> text</li>
        <li>Use <u>underlines</u> and <s>strikethrough</s></li>
        <li>Make lists (bullet and numbered)</li>
        <li>Align text left, center, or right</li>
        <li>Use headings (H1, H2, H3)</li>
      </ul>
      <p>Try the floating menu (select text) or bubble menu for quick formatting!</p>
    `,
    immediatelyRender: false,
  });

  const handleSave = () => {
    if (editor) {
      const content = editor.getHTML();
      const json = editor.getJSON();
      console.log('HTML:', content);
      console.log('JSON:', json);
      setLastSaved(new Date());
    }
  };

  const handleExport = () => {
    if (editor) {
      const content = editor.getHTML();
      const blob = new Blob([content], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${title.replace(/\s+/g, '_').toLowerCase()}.html`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };

  return (
    <Container className="py-4">
      <Row className="justify-content-center">
        <Col lg={10}>
          <Card className="shadow-sm border-0">
            <Card.Header className="bg-white border-bottom">
              <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
                <div className="flex-grow-1">
                  <Form.Control
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="border-0 fs-4 fw-bold p-0 bg-transparent"
                    placeholder="Document Title"
                  />
                  {lastSaved && <small className="text-muted">Last saved: {lastSaved.toLocaleTimeString()}</small>}
                </div>
                <div className="d-flex gap-2">
                  <Button variant="outline-secondary" onClick={handleExport}>
                    <i className="bi bi-download me-1"></i>
                    Export
                  </Button>
                  <Button variant="primary" onClick={handleSave}>
                    <i className="bi bi-save me-1"></i>
                    Save
                  </Button>
                </div>
              </div>
            </Card.Header>

            <MenuBar editor={editor} />

            <Card.Body className="p-0">
              {editor && (
                <>
                  <BubbleMenu editor={editor} tippyOptions={{ duration: 100 }}>
                    <div className="bg-dark rounded shadow-sm p-1 d-flex gap-1">
                      <Button
                        size="sm"
                        variant={editor.isActive('bold') ? 'light' : 'dark'}
                        onClick={() => editor.chain().focus().toggleBold().run()}
                      >
                        <i className="bi bi-type-bold"></i>
                      </Button>
                      <Button
                        size="sm"
                        variant={editor.isActive('italic') ? 'light' : 'dark'}
                        onClick={() => editor.chain().focus().toggleItalic().run()}
                      >
                        <i className="bi bi-type-italic"></i>
                      </Button>
                      <Button
                        size="sm"
                        variant={editor.isActive('underline') ? 'light' : 'dark'}
                        onClick={() => editor.chain().focus().toggleUnderline().run()}
                      >
                        <i className="bi bi-type-underline"></i>
                      </Button>
                    </div>
                  </BubbleMenu>

                  <FloatingMenu editor={editor} tippyOptions={{ duration: 100 }}>
                    <div className="bg-dark rounded shadow-sm p-1 d-flex gap-1">
                      <Button
                        size="sm"
                        variant="dark"
                        onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
                      >
                        <i className="bi bi-type-h1"></i>
                      </Button>
                      <Button size="sm" variant="dark" onClick={() => editor.chain().focus().toggleBulletList().run()}>
                        <i className="bi bi-list-ul"></i>
                      </Button>
                    </div>
                  </FloatingMenu>
                </>
              )}

              <div className="p-4">
                <EditorContent
                  editor={editor}
                  className="prose-editor"
                  style={{
                    minHeight: '400px',
                    outline: 'none',
                  }}
                />
              </div>
            </Card.Body>

            <Card.Footer className="bg-light border-top">
              <div className="d-flex justify-content-between align-items-center text-muted smaller">
                <span>
                  {editor && (
                    <>
                      {editor.getText().length} characters
                      {' · '}
                      {editor.getText().split(/\s+/).filter(Boolean).length} words
                    </>
                  )}
                </span>
                <span>
                  <i className="bi bi-markdown me-1"></i>
                  Markdown supported
                </span>
              </div>
            </Card.Footer>
          </Card>
        </Col>
      </Row>

      <style>{`
        .prose-editor .ProseMirror {
          outline: none;
        }
        .prose-editor .ProseMirror p.is-editor-empty:first-child::before {
          color: #adb5bd;
          content: attr(data-placeholder);
          float: left;
          height: 0;
          pointer-events: none;
        }
        .prose-editor .ProseMirror h1 { font-size: 2rem; margin-bottom: 1rem; font-weight: 600; }
        .prose-editor .ProseMirror h2 { font-size: 1.5rem; margin-bottom: 0.75rem; font-weight: 600; }
        .prose-editor .ProseMirror h3 { font-size: 1.25rem; margin-bottom: 0.5rem; font-weight: 600; }
        .prose-editor .ProseMirror ul { padding-left: 1.5rem; margin-bottom: 1rem; }
        .prose-editor .ProseMirror ol { padding-left: 1.5rem; margin-bottom: 1rem; }
        .prose-editor .ProseMirror li { margin-bottom: 0.25rem; }
        .prose-editor .ProseMirror p { margin-bottom: 1rem; line-height: 1.6; }
        .prose-editor .ProseMirror blockquote {
          border-left: 4px solid #dee2e6;
          padding-left: 1rem;
          margin-left: 0;
          font-style: italic;
          color: #6c757d;
        }
      `}</style>
    </Container>
  );
}

export default EditorPage;
