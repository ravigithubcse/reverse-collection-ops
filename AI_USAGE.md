# AI Usage Declaration

## Tools Used
- **Claude (Anthropic)** — Primary AI assistant used throughout development

## How AI Was Used

### Architecture & Design
- Discussed clean architecture patterns for Spring Boot (controller → service → repository)
- Validated Angular standalone component approach vs NgModules
- Reviewed database normalization for the 3-table schema

### Code Generation (Reviewed & Modified)
- Entity class stubs (Lombok annotations, JPA relationships)
- MapStruct mapper interface
- Angular component scaffolding (HTML/SCSS templates)
- SQL seed data with realistic Indian customer names

### Debugging
- Identified Angular Material version mismatch (v22 vs v19)
- Fixed TypeScript compilation errors
- Resolved Spring Boot JPA lazy loading strategy

## What Was Written Manually / Reviewed Line-by-Line
- `BookingServiceImpl` — all business logic, status transition validation, priority detection
- `BookingSpecification` — dynamic JPA predicate building
- Angular reactive form validators and error handling
- Proxy configuration and CORS settings
- Docker multi-stage build files
- All README documentation

## Key Prompts That Influenced Architecture
1. "Build this as a production-ready application, not a demo" → Led to clean architecture separation
2. "Use H2 as default so it runs without any setup" → Zero-friction local development
3. "Fix the ACTIONS column header missing in the table" → Explicit `<th>ACTIONS</th>` added
4. "Table headings should be dark" → Changed to `color: #374151` in table SCSS
