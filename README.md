<div align="center">

# REXVPN
### Next-Generation Multi-Protocol VPN Platform

**One Application. Multiple Protocols. Global Connectivity.**

A modern, scalable VPN ecosystem designed to bring multiple VPN technologies together in one unified experience.

<br/>

**ANDROID FIRST · MULTI-PROTOCOL · MULTI-SERVER · API-DRIVEN**

</div>

---

## 🌐 About REXVPN

> **Deployment status:** This repository still contains simulated authentication, billing, and VPN connection flows. Admin API routes are disabled when `NODE_ENV=production` until server-side admin authentication is implemented. Do not use the mock endpoints or sample VPN configurations as production services.

**REXVPN** is an ambitious multi-protocol VPN platform designed to simplify secure connectivity through a unified application and centralized account management system.

Instead of requiring users to install and manage multiple VPN clients, REXVPN aims to bring different VPN technologies into one integrated application.

The platform is being developed with an Android-first approach, supported by a centralized backend infrastructure that connects user accounts, subscriptions, server configurations, and VPN services.

Our vision is simple:

**Make secure connectivity easier, smarter, and more accessible.**

## ✨ Core Features

- **Unified VPN Experience** — Multiple VPN technologies within a single application.
- **Multi-Protocol Architecture** — Designed to support different VPN connection engines.
- **Global Server Infrastructure** — Access to geographically distributed VPN servers.
- **Centralized Account Management** — One account for managing subscriptions and services.
- **Subscription Synchronization** — Account status, expiration dates, and service information retrieved from the backend.
- **Smart Server Selection** — Browse and select available servers.
- **Modern User Interface** — Clean, intuitive, and user-focused application design.
- **Cross-Platform Vision** — Android first, with Windows and iOS planned for future development.

## 🔐 Supported VPN Technologies

The platform is designed around the following VPN technologies:

| Protocol | Technology |
|---|---|
| OpenVPN | OpenVPN |
| Cisco VPN | OpenConnect |
| L2TP | L2TP/IPsec |
| SSTP | SSTP |
| IKEv2 | StrongSwan |
| V2Ray | V2Ray |
| WireGuard | WireGuard |

*Protocol availability depends on the integration and implementation status of each VPN engine.*

## 🏗️ Platform Architecture

REXVPN follows a centralized service architecture.

The Android application communicates with the backend API to authenticate users, retrieve subscription information, load available VPN services, and obtain connection configurations.

### Main Components

**1. Android Client**
- User authentication
- Dashboard
- Subscription information
- Server selection
- Protocol selection
- VPN connection management
- Connection status and notifications

**2. Backend API**
- Authentication and authorization
- User account synchronization
- Subscription management
- Service provisioning
- Server configuration delivery
- Usage and account status management

**3. VPN Engine Layer**
- Independent protocol integrations
- Connection lifecycle management
- VPN service orchestration
- Error handling and reconnection management

**4. Infrastructure**
- VPN server management
- Multiple geographical locations
- Centralized service administration
- Provider API integration

## 🔄 User Experience

The intended user journey:

1. Download and install REXVPN.
2. Sign in using an existing REXLINK account.
3. Access the personal dashboard.
4. View active subscriptions and available services.
5. Select a VPN protocol.
6. Choose a preferred server.
7. Establish a VPN connection.
8. Monitor connection status.

## 🛠️ Development Roadmap

| Feature | Status |
|---|---|
| Project foundation | In development |
| Android application | In development |
| Modern UI/UX | In development |
| Backend API integration | Planned / In progress |
| User authentication | Planned / In progress |
| Subscription synchronization | Planned |
| Multi-protocol integration | In progress |
| Server management | Planned |
| Connection monitoring | Planned |
| Windows application | Planned |
| iOS application | Planned |

## 🎯 Project Vision

REXVPN is more than a conventional VPN client.

The long-term goal is to develop a unified connectivity ecosystem that combines multiple VPN technologies, centralized subscription management, scalable infrastructure, and a consistent user experience.

We believe users should not need multiple applications to manage different VPN services.

One application should be enough.

---

<div align="center">

### REXVPN

**One Platform. Every Connection.**

Built with a vision for a more connected digital world.

</div>
