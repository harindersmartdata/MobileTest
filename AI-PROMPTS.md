# AI Prompts Documentation

This document contains the key prompts used during the development of this React Native Account Setup App. These prompts can be reused or adapted for similar projects.

## Table of Contents

1. [Initial Project Planning](#initial-project-planning)
2. [Setup and Configuration](#setup-and-configuration)
3. [Code Generation](#code-generation)
4. [Testing](#testing)
5. [Debugging and Error Resolution](#debugging-and-error-resolution)
6. [Documentation](#documentation)

---

## Initial Project Planning

### Prompt 1: Project Requirements Analysis

**Context**: Beginning of project, need to understand full scope

**Prompt**:
```
I need to build a React Native app that replicates the "Account setup" experience from 
https://dev-cf.visageneral.com/register (skip CAPTCHA). This is a local-only exercise.

Requirements:
- Platform: React Native CLI with TypeScript (NOT Expo)
- Screens: Registration (5 fields), Login, Home/Profile
- Real-time validation with inline errors
- Secure credential storage (Keychain/Keystore)
- Session persistence
- Form state persistence
- Unit tests with >95% coverage
- ESLint + Prettier configured
- No hardcoded strings (all in constants)
- Production-grade code quality
- DRY principle
- Accessibility compliant

Phone format: (XXX) XXX-XXXX like (210) 634-1796

Validation requirements:
- Email: standard format
- Password: min 8 chars, uppercase, lowercase, number, special char
- Names: min 2 chars, letters and spaces only
- Phone: exactly 10 digits with auto-formatting

Security:
- Password hashing (bcrypt)
- No plaintext storage
- Lockout after 5 failed attempts (15 min)

Before starting, provide a comprehensive project plan covering:
1. Complete architecture
2. Folder structure
3. Technology stack with justification
4. Implementation phases with timeline
5. Validation rules detail
6. Security approach
7. Testing strategy
8. Deliverables checklist

Make sure the plan strictly adheres to ALL requirements with zero assumptions.
```

**Outcome**: 
- Generated comprehensive PROJECT_PLAN.md
- Identified all dependencies
- Created phase-by-phase implementation roadmap
- Estimated 8-hour timeline

**Why It Worked**: 
- Provided complete requirements upfront
- Explicitly stated constraints (no Expo, no assumptions)
- Requested specific deliverable format
- Included validation and security details

---

## Setup and Configuration

### Prompt 2: Project Initialization

**Context**: Starting fresh React Native project

**Prompt**:
```
Initialize a React Native CLI project with TypeScript following Phase 1 of the project plan:

1. Use React Native CLI (latest) with TypeScript template
2. Install these dependencies:
   - Navigation: @react-navigation/native, @react-navigation/stack, react-native-screens, react-native-safe-area-context
   - Forms: react-hook-form
   - Storage: react-native-keychain, @react-native-async-storage/async-storage, react-native-bcrypt, isaac
   - Testing: @testing-library/react-native, @testing-library/jest-native
   - Linting: @typescript-eslint/parser, @typescript-eslint/eslint-plugin, prettier, eslint-config-prettier
3. Configure TypeScript strict mode
4. Configure ESLint with React Native preset + Prettier integration
5. Create folder structure as per project plan
6. Update package.json scripts: start, ios, android, test, lint, lint:fix, tsc, format

Execute step by step and report any issues.
```

**Outcome**:
- Successfully initialized project
- All dependencies installed
- TypeScript strict mode enabled
- ESLint and Prettier configured

**Why It Worked**:
- Step-by-step instructions
- Specific dependency list
- Clear configuration requirements

---

### Prompt 3: TypeScript Strict Configuration

**Context**: Need strict TypeScript setup

**Prompt**:
```
Update tsconfig.json to enable strict TypeScript mode with these settings:
- strict: true
- noImplicitAny: true
- strictNullChecks: true
- strictFunctionTypes: true
- strictBindCallApply: true
- strictPropertyInitialization: true
- noImplicitThis: true
- alwaysStrict: true
- noUnusedLocals: true
- noUnusedParameters: true
- noImplicitReturns: true
- noFallthroughCasesInSwitch: true

Ensure it extends @react-native/typescript-config and excludes node_modules, Pods.
```

**Outcome**:
- Strict TypeScript configuration applied
- Zero `any` types allowed
- Type safety enforced across codebase

---

## Code Generation

### Prompt 4: Constants and Type Definitions

**Context**: Need to centralize all strings and create type safety

**Prompt**:
```
Create all constants and TypeScript types following the "no hardcoded strings" rule:

1. src/types/index.ts - Define interfaces:
   - User (email, firstName, lastName, phoneNumber)
   - Credentials (extends User, adds password)
   - RegistrationFormData (form fields)
   - LoginFormData (email, password)
   - ValidationError (record of field errors)
   - AuthContextType (user, isLoading, login, register, logout methods)

2. src/constants/messages.ts - ALL UI text including:
   - Screen titles
   - Field labels (Email Address, Password, First Name, Last Name, Phone Number)
   - Button texts (Save & Start, Login, Logout)
   - Placeholders
   - Success and error messages
   - Link texts

3. src/constants/validationRules.ts - Validation rules with:
   - Regex patterns for email, phone, names
   - Password requirements (min length, patterns for uppercase, lowercase, number, special)
   - Error message templates for each validation

4. src/constants/colors.ts - Color palette matching website design

5. src/constants/config.ts - App configuration (max login attempts, lockout duration, autosave interval)

Ensure ZERO hardcoded strings remain in the codebase.
```

**Outcome**:
- Complete type safety established
- All UI text centralized
- Easy internationalization support in future
- Validation rules reusable

---

### Prompt 5: Validation Utilities

**Context**: Need robust validation functions

**Prompt**:
```
Implement validation functions in src/utils/validators.ts:

1. validateEmail(email: string): string | true
   - Return true if valid, error message if invalid
   - Use regex from constants

2. validatePassword(password: string): string | true
   - Check min 8 chars, uppercase, lowercase, number, special
   - Return specific error for first failed requirement

3. validateName(name: string, fieldName: string): string | true
   - Check min 2 chars, letters and spaces only
   - Use fieldName in error message

4. validatePhone(phone: string): string | true
   - Check exactly 10 digits
   - Allow formatted (XXX) XXX-XXXX or unformatted

5. validateRequired(value: string, fieldName: string): string | true
   - Check non-empty, non-whitespace

Also create src/utils/formatters.ts:
- formatPhoneNumber(value: string): string
  - Auto-format to (XXX) XXX-XXXX as user types
  - Handle backspace correctly

Use error messages from constants/validationRules.ts.
Include comprehensive unit tests for both files with 100% coverage.
```

**Outcome**:
- Robust validation functions
- Phone auto-formatting working perfectly
- 100% test coverage for utils

**Why It Worked**:
- Specific function signatures provided
- Clear return type expectations
- Required test coverage specified

---

### Prompt 6: Authentication Service

**Context**: Need secure authentication with password hashing

**Prompt**:
```
Implement src/services/authService.ts with secure authentication:

1. register(userData: RegistrationFormData): Promise<void>
   - Hash password using react-native-bcrypt (10 rounds)
   - Store user credentials in Keychain using react-native-keychain
   - Service name: CONFIG.STORAGE_KEYS.USER_CREDENTIALS
   - Clear partial form data after success

2. login(email: string, password: string): Promise<User>
   - Retrieve credentials from Keychain
   - Compare passwords using bcrypt.compare()
   - Create session in Keychain (service: USER_SESSION)
   - Clear failed attempts on success
   - Increment failed attempts on failure
   - Throw descriptive errors

3. logout(): Promise<void>
   - Clear session from Keychain
   - Clear failed attempts

4. getCurrentUser(): Promise<User | null>
   - Get user from session Keychain
   - Return null if no session

5. incrementFailedAttempts(): Promise<number>
   - Track attempts in AsyncStorage
   - Return new count

6. getFailedAttempts(): Promise<number>
   - Return current count
   - Clear if lockout expired

7. isAccountLocked(): Promise<boolean>
   - Check if attempts >= 5
   - Consider lockout expiry (15 min)

Security requirements:
- NEVER store plaintext passwords
- Use bcrypt for hashing
- Use Keychain for sensitive data
- Handle all errors gracefully

Include comprehensive unit tests with mocked Keychain and bcrypt.
```

**Outcome**:
- Secure password hashing implemented
- Proper Keychain usage
- Lockout mechanism working
- 93.67% test coverage

---

### Prompt 7: React Hook Form Integration

**Context**: Need real-time validation with React Hook Form

**Prompt**:
```
Create src/components/forms/RegistrationForm.tsx using React Hook Form:

Requirements:
1. Use mode: 'onChange' for real-time validation
2. Fields: email, password, firstName, lastName, phoneNumber
3. Integrate validators from utils/validators.ts
4. Display errors immediately under each field (red text)
5. Submit button disabled until all fields valid (use formState.isValid)
6. Auto-format phone number as user types
7. Auto-save partial data every 2 seconds to AsyncStorage
8. Load saved data on mount
9. Focus management: Return key moves to next field, Done on last field
10. Appropriate keyboard types: email, default, phone
11. Password field: secureTextEntry
12. Names: capitalize first letter

Props:
- onSubmit: (data: RegistrationFormData) => void
- initialData?: Partial<RegistrationFormData>

Use all text from constants/messages.ts.
Use custom TextInput component.
```

**Outcome**:
- Real-time validation working perfectly
- Phone auto-formatting seamless
- Form state persistence working
- Smooth keyboard navigation

---

## Testing

### Prompt 8: Comprehensive Unit Tests

**Context**: Need to exceed 95% test coverage

**Prompt**:
```
Write comprehensive unit tests to achieve >95% coverage:

1. src/__tests__/services/authService.test.ts:
   - Test registration with valid data
   - Test registration failure (Keychain error)
   - Test login success
   - Test login with wrong email
   - Test login with wrong password
   - Test logout
   - Test getCurrentUser (with and without session)
   - Test failed attempt increment
   - Test lockout mechanism (before, at, and after 5 attempts)
   - Test lockout expiry
   - Mock react-native-keychain, react-native-bcrypt, AsyncStorage

2. src/__tests__/components/Button.test.tsx:
   - Test renders with title
   - Test onPress called when pressed
   - Test onPress not called when disabled
   - Test loading indicator shown
   - Test accessibility props

3. src/__tests__/components/TextInput.test.tsx:
   - Test renders with label
   - Test onChangeText called
   - Test error message displayed
   - Test secureTextEntry prop
   - Test accessibility props

4. src/__tests__/components/ErrorText.test.tsx:
   - Test displays when visible
   - Test hidden when not visible
   - Test accessibility role

Ensure all tests are independent, have proper setup/teardown, and cover edge cases.
Target: >95% coverage.
```

**Outcome**:
- 95.34% test coverage achieved
- 84 tests passing
- Comprehensive edge case coverage

**Why It Worked**:
- Specific test scenarios listed
- Clear coverage target
- Mock requirements specified

---

## Debugging and Error Resolution

### Prompt 9: TypeScript Error Resolution

**Context**: TypeScript errors after implementing services

**Prompt**:
```
Fix these TypeScript errors in src/services/validationService.ts:

Error: Type 'string | true' is not assignable to type 'string | undefined'

Current code:
```typescript
const emailError = validateEmail(data.email);
if (emailError) {
  errors.email = emailError; // Error here
}
```

The validators return `string | true` (true if valid, error string if invalid).
Need to properly handle this in validationService.
```

**Outcome**:
- Fixed by checking `if (emailError !== true)`
- Proper type narrowing applied
- Zero TypeScript errors

---

### Prompt 10: Jest Native Module Mock

**Context**: Tests failing due to native module access

**Prompt**:
```
Tests are failing with error:
[@RNC/AsyncStorage]: NativeModule: AsyncStorage is null

Create jest.setup.js to mock:
1. @react-native-async-storage/async-storage
2. react-native-keychain
3. react-native-reanimated

Update jest.config.js with:
- setupFilesAfterEnv pointing to jest.setup.js
- transformIgnorePatterns for React Native modules

Ensure tests can run without native modules.
```

**Outcome**:
- All native modules properly mocked
- Tests passing without errors
- Proper Jest configuration

---

## Documentation

### Prompt 11: Comprehensive README

**Context**: Need professional documentation

**Prompt**:
```
Create comprehensive README.md with these sections:

1. Project title and description
2. Features list (implemented)
3. Prerequisites (Node.js, React Native CLI, Xcode, Android Studio)
4. Installation instructions (step-by-step)
5. Running the app (iOS and Android)
6. Available scripts table
7. Project architecture explanation with folder structure
8. State management approach
9. Navigation approach
10. Validation rules (detailed for each field)
11. Security approach (password hashing, Keychain, lockout)
12. Features implemented checklist
13. Testing section (how to run, coverage report)
14. Design decisions and trade-offs:
    - Why React Hook Form over Formik
    - Why Context API over Redux
    - Why react-native-keychain
    - Limitations and future improvements
15. Code quality standards (TypeScript, linting, DRY principle, error handling)
16. Troubleshooting section (common issues)
17. Screenshots placeholder

Use professional tone, clear formatting with tables and code blocks.
```

**Outcome**:
- Professional, comprehensive README
- Clear setup instructions
- Well-documented architecture
- All requirements covered

---

## Tips for Reproducing Results

### Effective Prompt Patterns

1. **Be Specific About Output Format**
   ```
   "Create X in file Y with these properties: [list]"
   ```

2. **Provide Context**
   ```
   "Given that we're using React Hook Form, implement..."
   ```

3. **Specify Quality Standards**
   ```
   "Production-grade code with error handling, TypeScript strict mode, 100% test coverage"
   ```

4. **Include Constraints**
   ```
   "Do not use any hardcoded strings, all text must come from constants/messages.ts"
   ```

5. **Request Verification**
   ```
   "After implementation, run tests and report coverage"
   ```

### Iterative Refinement Process

1. **Initial Prompt** → Generate code
2. **Run Tests/Checks** → Identify errors
3. **Provide Error Output** → "Fix error: [paste error]"
4. **Verify Fix** → Run checks again
5. **Repeat Until Clean**

### Common Prompt Additions

- "Follow the existing pattern in [file]"
- "Use the same approach as [reference]"
- "Ensure it matches the style of [example]"
- "Include comprehensive unit tests"
- "Add proper TypeScript types"
- "Use error messages from constants"
- "Add accessibility properties"

---

## Prompt Evolution Examples

### Before (Vague)
```
Create a registration form
```

### After (Effective)
```
Create src/components/forms/RegistrationForm.tsx using React Hook Form with:
- 5 fields: email, password, firstName, lastName, phoneNumber
- Real-time validation (mode: 'onChange')
- Error display under each field
- Phone auto-formatting
- Submit button disabled until valid
- Auto-save partial data every 2 seconds
- All text from constants/messages.ts
- Proper accessibility labels
- Focus management with Return key
```

**Result**: Much more specific, comprehensive implementation on first try.

---

## Key Learnings

1. **Comprehensive Initial Prompts Work Best**
   - Provide all requirements upfront
   - Reduces back-and-forth iterations
   - Better understanding of full scope

2. **Iterative Error Resolution is Efficient**
   - Provide exact error messages
   - Include relevant code context
   - AI quickly identifies root cause

3. **Quality Standards Must Be Explicit**
   - "Production-grade" triggers better practices
   - "Test coverage >95%" ensures comprehensive tests
   - "No hardcoded strings" enforces consistency

4. **Context Preservation is Valuable**
   - Reference previous files and patterns
   - Maintain consistency across codebase
   - AI learns project conventions

5. **Verification Loops Catch Issues Early**
   - Run tests/linters after each phase
   - Address issues before moving forward
   - Prevents compounding errors

---

## Conclusion

These prompts demonstrate the effective use of AI for React Native development. Key success factors:

- **Clarity**: Specific requirements and constraints
- **Context**: References to existing code and patterns
- **Quality**: Explicit standards and verification steps
- **Iteration**: Feedback loop with error outputs

By following these patterns, similar projects can be completed efficiently while maintaining high code quality.

