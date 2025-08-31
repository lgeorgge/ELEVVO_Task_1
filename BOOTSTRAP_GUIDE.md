# Bootstrap Integration Guide

## ✅ Bootstrap Successfully Added!

Your React project now has Bootstrap 5 integrated and ready to use.

## 📦 What's Installed

-   **Bootstrap 5.3.x** - Latest version of Bootstrap
-   **@popperjs/core** - Required dependency for Bootstrap components

## 🚀 How to Use

### 1. Bootstrap is Already Imported

The Bootstrap CSS and JS are automatically imported in `src/App.tsx`:

```tsx
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
```

### 2. Available Components

You can now use all Bootstrap components directly in your JSX:

#### Grid System

```tsx
<div className="container">
	<div className="row">
		<div className="col-md-6">Half width on medium screens</div>
		<div className="col-md-6">Half width on medium screens</div>
	</div>
</div>
```

#### Buttons

```tsx
<button className="btn btn-primary">Primary Button</button>
<button className="btn btn-success">Success Button</button>
<button className="btn btn-danger">Danger Button</button>
```

#### Cards

```tsx
<div className="card">
	<div className="card-body">
		<h5 className="card-title">Card Title</h5>
		<p className="card-text">Card content goes here.</p>
	</div>
</div>
```

#### Forms

```tsx
<form>
	<div className="mb-3">
		<label htmlFor="email" className="form-label">
			Email
		</label>
		<input type="email" className="form-control" id="email" />
	</div>
	<button type="submit" className="btn btn-primary">
		Submit
	</button>
</form>
```

#### Alerts

```tsx
<div className="alert alert-success" role="alert">
	This is a success alert!
</div>
```

### 3. Utility Classes

Bootstrap provides many utility classes for spacing, colors, and more:

```tsx
// Spacing
<div className="mt-3 mb-4 p-2">Margin top, margin bottom, padding</div>

// Colors
<p className="text-primary">Primary text color</p>
<p className="text-success">Success text color</p>

// Backgrounds
<div className="bg-light p-3">Light background with padding</div>

// Flexbox
<div className="d-flex justify-content-between align-items-center">
  <span>Left content</span>
  <span>Right content</span>
</div>
```

## 🎨 Demo Component

Check out `src/components/BootstrapDemo.tsx` for examples of various Bootstrap components in action.

## 📱 Responsive Design

Bootstrap's grid system is mobile-first and responsive:

-   `col-12` - Full width on all screens
-   `col-md-6` - Half width on medium screens and up
-   `col-lg-4` - One-third width on large screens and up

## 🔧 Customization

To customize Bootstrap colors or add custom styles, you can:

1. Override Bootstrap variables in your CSS
2. Add custom CSS classes
3. Use Bootstrap's utility classes for quick styling

## 📚 Resources

-   [Bootstrap 5 Documentation](https://getbootstrap.com/docs/5.3/)
-   [Bootstrap Components](https://getbootstrap.com/docs/5.3/components/)
-   [Bootstrap Utilities](https://getbootstrap.com/docs/5.3/utilities/)

## 🎯 Next Steps

1. Start building your components using Bootstrap classes
2. Check out the demo component for inspiration
3. Customize the design to match your brand
4. Use Bootstrap's responsive utilities for mobile-friendly layouts

Happy coding! 🚀
