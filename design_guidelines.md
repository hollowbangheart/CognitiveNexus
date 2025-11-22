# Design Guidelines: Self-Evolving AI Assistant Platform

## Design Approach
**System-Based Approach** drawing from Linear's technical precision, Notion's information organization, and Material Design's component patterns. This is a utility-focused productivity tool requiring clarity, efficiency, and sophisticated data visualization.

## Core Design Principles
1. **Information Hierarchy**: Clear visual distinction between chat, code execution, tools, and memory systems
2. **Technical Precision**: Monospaced fonts for code, clean sans-serif for UI
3. **Purposeful Density**: Efficient use of space without overwhelming the user
4. **Real-time Feedback**: Clear visual indicators for AI processing, code execution, and memory operations

## Layout System

**Primary Structure**: Multi-panel application layout
- Left Sidebar (260px): Navigation, model selection, conversation history, skill library
- Main Content Area (flex-grow): Chat interface, code execution results
- Right Panel (340px, collapsible): Memory viewer, active tools, system monitoring

**Spacing Primitives**: Use Tailwind units of 2, 3, 4, 6, and 8 for consistent rhythm
- Component padding: p-4 to p-6
- Section spacing: space-y-4 to space-y-6
- Panel gaps: gap-6

## Typography

**Font Families**:
- UI Text: Inter (400, 500, 600)
- Code/Technical: JetBrains Mono (400, 500)

**Hierarchy**:
- Page titles: text-2xl font-semibold
- Section headers: text-lg font-medium
- Body text: text-base font-normal
- Code blocks: text-sm font-mono
- Labels/metadata: text-xs font-medium uppercase tracking-wide

## Component Library

### Navigation & Controls
**Sidebar Navigation**
- Vertical list with icon + label
- Active state with subtle background treatment
- Grouped sections (Conversations, Tools, Memory, Settings)
- Model switcher dropdown at top with current model badge

**Model Selector**
- Dropdown showing available AI models
- Visual indicators for model capabilities (text generation, code, search)
- Quick-switch keyboard shortcuts

### Chat Interface
**Message Layout**
- User messages: Right-aligned with distinct container
- AI messages: Left-aligned, full width for long responses
- Streaming indicator with animated dots
- Timestamp and model used shown on hover

**Input Area**
- Multi-line textarea with auto-expand (max 6 lines)
- Send button (icon only)
- Attachment/tool invocation buttons
- Character count for context management

**Code Blocks Within Chat**
- Syntax highlighting
- Copy button in top-right
- Language label
- Line numbers for blocks >5 lines
- Execute button for runnable code

### Tool & Skill Management
**Skill Cards**
- Card-based grid layout (grid-cols-2 xl:grid-cols-3)
- Icon, name, description, last used timestamp
- Usage count badge
- Quick action buttons (Edit, Execute, Delete)

**Code Execution Panel**
- Split view: Code editor above, output console below
- Run button with keyboard shortcut indicator
- Status indicator (Running, Success, Error)
- Execution time and resource usage metrics

### Memory System
**Memory Viewer**
- Timeline view of stored information
- Search bar with semantic search indicator
- Tags/categories for filtering
- Expandable entries showing full context

**Vector Database Visualization**
- Cluster visualization showing related memory groups
- Search relevance scores
- Memory usage indicator (storage capacity)

### Tool Discovery Interface
**Need Detection Display**
- When AI identifies missing capability, show suggestion card
- Proposed solution preview
- One-click approval to generate tool
- Safety review checkbox for code execution permissions

## Data Visualization

**Execution Results**
- Tables for structured data with sortable headers
- JSON viewer with collapsible tree structure
- Charts/graphs for numerical data (use Chart.js via CDN)
- Image/media embedding for visual outputs

**Progress Indicators**
- Streaming text: Cursor blinking animation
- Code execution: Linear progress bar
- Search operations: Spinner with status text
- Tool generation: Step-by-step progress list

## Interaction Patterns

**Real-time Updates**
- WebSocket connection status indicator in header
- Toast notifications for background tasks
- Inline editing for system prompts and configurations
- Drag-and-drop for file uploads and tool organization

**Keyboard Navigation**
- Global search: Cmd/Ctrl + K
- New conversation: Cmd/Ctrl + N
- Focus input: Cmd/Ctrl + L
- Cycle through tools: Cmd/Ctrl + Arrow keys

## Accessibility
- ARIA labels for all interactive elements
- Keyboard focus indicators with visible outline
- Screen reader announcements for AI responses
- High contrast mode toggle in settings
- Consistent tab order throughout application

## Images
No hero images needed - this is a functional application, not marketing content. Include:
- Model provider logos in model selector (32x32px)
- Empty state illustrations for new conversations, no tools, empty memory (240x240px centered)
- Icon library: Use Heroicons via CDN for all UI icons

## Layout Constraints
- Maximum content width: none (full application layout)
- Sidebar widths: Fixed pixel values for consistency
- Main content: Responsive with min-width constraints
- No forced viewport heights - natural content flow
- Responsive breakpoints: Collapse right panel on <1280px, stack layout on <768px