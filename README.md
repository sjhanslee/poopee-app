# Poopee 🚻

[![React Native](https://img.shields.io/badge/React%20Native-0.71.7-blue?logo=react)](https://reactnative.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0.2-blue?logo=typescript)](https://www.typescriptlang.org/)
[![GraphQL](https://img.shields.io/badge/GraphQL-Apollo-purple?logo=graphql)](https://www.apollographql.com/)

**Poopee** is a **location-based restroom finder app** that helps users quickly locate nearby public restrooms with ease.

---

## 🌟 Features

* 📍 **Nearby Restrooms:** Find restrooms near your current location.
* 🗺 **Map View:** Visualize restroom locations on an interactive map.
* 🔍 **Filter Amenities:** Search for accessible restrooms, baby changing tables, etc.
* ➕ **Add Restroom (Admin Approval):** Users can submit new restrooms. Once approved by an admin, they are added to the app.

---

<!-- ## 🎬 Demo

![App Screenshot](link-to-screenshot)
*Replace with actual screenshot or GIF.*

[Live Demo (Optional)](https://your-demo-link.com)

--- -->

## 🛠 Tech Stack

**Frontend:**

* React Native
* TypeScript
* Apollo Client (GraphQL)
* React Navigation
* react-native-maps

**Other Libraries:**

* react-native-permissions
* react-native-geolocation-service
<!-- * (Add any others you use) -->

<!-- **Backend:**

* (Optional: if you have one, e.g., Node.js, Express, PostgreSQL, GraphQL API) -->

---

## 🚀 Installation

1. **Clone the repo:**

```bash
git clone https://github.com/sjhanslee/poopee-app.git
cd poopee-app
```

2. **Install dependencies:**

```bash
yarn install
```

3. **Configure environment variables:**

```env
# Create your own .env file
cp .env.example .env
# Fill in your own API keys

IS_PRODUCTION=<true or false>
ENV=your_environment
BASE_URL=your_base_url
GOOGLE_MAPS_API_KEY=your_google_api_key
SENTRY_DSN=your_sentry_dsn
```

4. **Run the app:**

```bash
# Android
yarn androidProductionDebug      # Production debug build
yarn androidStagingDebug         # Staging debug build

# iOS
yarn iosProductionDebug          # Production debug build on default simulator
yarn iosStagingDebug             # Staging debug build on default simulator
yarn iosProductionRelease        # Production release build
```

---

## ⚡ Usage

1. Open the app.
2. Allow location access to find nearby restrooms.
3. Explore the map or list to locate restrooms.
4. Add restrooms to help others.

---

## 🔗 Example GraphQL Queries

```graphql
query GetPlacesNearby(
  $coordinates: CoordinatesInput!
  $genders: [Gender!]
  $restroomTypes: [RestroomType!]
  $restroomFeatures: [RestroomFeature!]
  $categories: [CategoriesInput!]
  $reviewStates: [ReviewState!]
  $publishStates: [PublishState!]
  $limit: Int
  $offset: Int
) {
  getPlacesNearby(
    coordinates: $coordinates
    genders: $genders
    restroomTypes: $restroomTypes
    restroomFeatures: $restroomFeatures
    categories: $categories
    reviewStates: $reviewStates
    publishStates: $publishStates
    limit: $limit
    offset: $offset
  ) {
    _id
    reviewState
    publishState
    name
    areaName
    generalCategory
    specificCategory
    coordinates {
      latitude
      longitude
    }
    imageUrls
    mainImageUrl
    openingHours {
      days {
        dayNumber
        timeRanges {
          openTime
          closeTime
        }
      }
    }
    restroomImages {
      gender
      type
      floorCode
      url
    }
    restroomFeatures {
      gender
      feature
    }
    locationCount
    isFree
    cheapestItem {
      price
      currencyCode
    }
    createdAt
    updatedAt
  }
}
```
