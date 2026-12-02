# Product Data Model Schema (@cake-commerce)

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "title": "Product",
  "type": "object",
  "properties": {
    "id": { "type": "integer" },
    "name": { "type": "string" },
    "category": { "type": "string", "enum": ["celebration", "wedding", "theme", "chocolate", "fruit", "custom"] },
    "flavor": { "type": "string" },
    "price": { "type": "number" },
    "originalPrice": { "type": "number" },
    "rating": { "type": "number" },
    "reviewCount": { "type": "integer" },
    "sizes": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "label": { "type": "string" },
          "weight": { "type": "string" },
          "priceMultiplier": { "type": "number" }
        }
      }
    },
    "egglessAvailable": { "type": "boolean" },
    "egglessSurcharge": { "type": "number" },
    "isTrending": { "type": "boolean" },
    "isBestseller": { "type": "boolean" },
    "image": { "type": "string" },
    "galleryImages": { "type": "array", "items": { "type": "string" } },
    "description": { "type": "string" },
    "ingredients": { "type": "string" },
    "storageCare": { "type": "string" },
    "tags": { "type": "array", "items": { "type": "string" } }
  },
  "required": ["id", "name", "category", "price", "image"]
}
```
