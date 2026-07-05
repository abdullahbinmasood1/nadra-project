# Digital Citizen ID Registration & Verification System

A full-stack web application inspired by NADRA's citizen registration process — built as a pre-internship showcase project.

## Overview

This system allows citizens to apply for a Digital ID, track their application status, and verify approved IDs — while an admin panel handles reviewing, approving, or rejecting applications and auto-generating CNIC numbers with a QR-coded digital ID card.

## Features

- **Citizen Application Form** — submit personal details to apply for a Digital ID
- **Application Tracking** — check status (Pending / Approved / Rejected) using a tracking ID
- **Admin Authentication** — secure login using hashed passwords and JWT sessions
- **Admin Dashboard** — view all applications, approve or reject them
- **Auto-Generated CNIC Numbers** — created automatically upon approval
- **Digital ID Card** — a visual card with a scannable QR code, generated after approval
- **Public CNIC Verification** — anyone can verify if a CNIC number is valid and approved

## Tech Stack

- **Frontend & Backend:** Next.js (App Router)
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Styling:** Tailwind CSS
- **Authentication:** JWT + bcrypt (password hashing)
- **QR Code Generation:** qrcode.react

## Project Structure