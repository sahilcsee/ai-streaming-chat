# Notes — Hand-built Components vs shadcn/ui

I first built the Modal, Tabs, and Disclosure components myself using React and TypeScript. After that, I installed shadcn/ui and added its Dialog and Tabs components so I could compare the generated source code with my own implementation.

## What shadcn handled better

### 1. More complete focus management

My hand-built modal included basic focus trapping and returned focus to the element that opened the modal. However, shadcn's Dialog provides a more complete focus-management system and handles focus behavior through its underlying dialog implementation.

### 2. More complete keyboard and accessibility behavior

My Tabs component handled Arrow Left, Arrow Right, Home, and End. However, shadcn's Tabs implementation provides a more complete implementation of the ARIA tabs pattern, including focus behavior, keyboard interaction, and relationships between tabs and their panels.

### 3. Reusable component structure

My components were written specifically for this playground. Shadcn provides a more reusable structure with separate components such as Dialog, DialogTrigger, DialogContent, DialogTitle, and DialogClose. This makes the components easier to compose in larger applications.

## What I learned

Building the components myself first helped me understand what accessibility features are actually required. The shadcn source showed me that an accessible component involves more than just making the visual interaction work.

The main difference is that my implementation focused on the basic required behavior, while shadcn provides a more complete and reusable implementation.

I would still review generated component code instead of blindly using it because I need to understand how the accessibility and keyboard behavior works.