# Custom Hooks Documentation

This directory contains custom React hooks that provide reusable functionality across the application. These hooks follow React's best practices and are designed to be modular and maintainable.

## Available Hooks

### Authentication & User Management

#### `use-supabase.ts`

A comprehensive hook for Supabase integration that provides:

- Database operations (CRUD)
- Image upload functionality
- Authentication management
- Secure storage integration

```typescript
import { useSupabase } from '@/lib/hooks';

// Example usage
const { insertDb, updateDb, deleteDb, getDb } = useSupabase();
```

#### `use-user.ts`

Manages user state and authentication:

- User session management
- Authentication state
- User profile data

### Device & System

#### `use-device.ts`

Provides device-specific information and capabilities:

- Device type detection
- Platform-specific features
- Device capabilities

#### `use-permissions.ts`

Handles device permissions:

- Camera permissions
- Location permissions
- Notification permissions

### Features & Functionality

#### `use-camera-library.ts`

Camera and image library integration:

- Camera access
- Image picking
- Image processing

#### `use-notification.ts`

Push notification management:

- Notification handling
- Push token management
- Notification permissions

#### `use-revenuecat.ts`

RevenueCat integration for in-app purchases:

- Subscription management
- Purchase verification
- Product information

#### `use-tracking.ts`

Analytics and tracking functionality:

- Event tracking
- User behavior analytics
- Performance monitoring

### UI & Theme

#### `use-selected-theme.tsx`

Theme management:

- Theme switching
- Theme persistence
- Dark/Light mode support

### Utility Hooks

#### `use-is-first-time.tsx`

First-time user experience management:

- App first launch detection
- Onboarding state
- Feature introduction tracking

#### `use-log.ts`

Logging utility:

- Debug logging
- Error tracking
- Performance monitoring

#### `use-updates.ts`

App update management:

- Update checking
- Version comparison
- Update prompting

## Usage Guidelines

1. **Import Pattern**

```typescript
import { useHookName } from '@/lib/hooks';
```

2. **TypeScript Support**
   All hooks are fully typed and provide proper TypeScript definitions.

3. **Error Handling**
   Hooks implement proper error handling and provide meaningful error messages.

4. **Performance**
   Hooks are optimized for performance and implement proper cleanup in useEffect hooks.

## Best Practices

1. Always destructure only the needed functions/values from hooks
2. Implement proper error handling when using hooks
3. Follow the TypeScript types provided by each hook
4. Clean up subscriptions and listeners in useEffect cleanup functions

## Contributing

When adding new hooks:

1. Follow the existing naming convention
2. Provide proper TypeScript types
3. Include error handling
4. Add documentation
5. Write tests if applicable

## Dependencies

These hooks may depend on various packages. Make sure to check the individual hook files for specific dependencies.
