# Justin Zedonis - IT Portfolio

## Project Overview

This website is my personal IT portfolio that I created for my Web Development course. It includes information about my background, technical skills, projects, and career goals. I built it using HTML, CSS, and JavaScript.

## Accessibility Improvements

For Milestone 3, I tested all three pages of my website using the WAVE accessibility evaluation tool.

My Home, Projects, and About pages all returned zero errors, zero contrast errors, and zero alerts.

I also checked my website's colors using the WebAIM Contrast Checker to make sure the text and background combinations met WCAG AA standards.

Some of the accessibility improvements I made include:

- **HTML Syntax:** I corrected an HTML syntax error to make sure the page structure was valid.
- **Keyboard Accessibility:** I added visible focus outlines so users navigating with a keyboard can see which element is selected.
- **Color Contrast:** I checked my text and background colors to make sure they were readable.
- **Form Labels:** I added labels to each contact form field so users and assistive technologies can identify them.
- **Form Validation:** I added error messages that explain when required information is missing or entered incorrectly.
- **ARIA Attributes:** I connected form fields to their error messages and added a status message for validation feedback.

## Visual Design - Gestalt Principles

I used two Gestalt principles to make my website easier to navigate and understand.

**1. Proximity**

I grouped related information together using sections, project cards, and form fieldsets. This helps visitors understand which information belongs together without having to search through the page.

**2. Similarity**

I used consistent colors, fonts, spacing, and styling throughout my website. My project cards and form fields follow similar designs so visitors can recognize related elements.

## Color Palette

I kept the same color palette across all three pages.

- Navy Blue: #14213D
- White: #FFFFFF
- Blue: #0077CC
- Light Background: #F4F7FB

I used these colors consistently throughout the website to keep the design organized and readable.

## Accessible Contact Form

I added a contact form to my About & Contact page.

The form includes fields for a full name, email address, and message. Each field has a label, and I used fieldsets and legends to group related information.

I also added JavaScript validation that checks for missing information and invalid email addresses. When an error occurs, the form displays a message, highlights the field, and moves keyboard focus to the first invalid field.

The form currently demonstrates accessible validation but does not actually send messages.

## Testing Results

- Home Page: 0 WAVE errors
- Projects Page: 0 WAVE errors
- About & Contact Page: 0 WAVE errors
- WCAG AA Color Contrast: Passed the tested color combinations
- Contact Form: Tested with empty fields and valid information

## Technologies Used

- HTML5
- CSS3
- JavaScript
- GitHub Pages
- WAVE Accessibility Evaluation Tool
- WebAIM Contrast Checker

## Website

https://jzedonis15.github.io/justin-portfolio/