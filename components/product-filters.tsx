"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"

export function ProductFilters() {
  const [priceRange, setPriceRange] = useState([0, 50])
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedRoastLevels, setSelectedRoastLevels] = useState<string[]>([])

  const categories = ["Single Origin", "Blend", "Decaf", "Espresso"]
  const roastLevels = ["Light", "Medium", "Medium-Dark", "Dark"]

  const handleCategoryChange = (category: string, checked: boolean) => {
    if (checked) {
      setSelectedCategories([...selectedCategories, category])
    } else {
      setSelectedCategories(selectedCategories.filter((c) => c !== category))
    }
  }

  const handleRoastLevelChange = (roastLevel: string, checked: boolean) => {
    if (checked) {
      setSelectedRoastLevels([...selectedRoastLevels, roastLevel])
    } else {
      setSelectedRoastLevels(selectedRoastLevels.filter((r) => r !== roastLevel))
    }
  }

  const clearFilters = () => {
    setPriceRange([0, 50])
    setSelectedCategories([])
    setSelectedRoastLevels([])
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Filters</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Price Range */}
          <div>
            <Label className="text-sm font-medium mb-3 block">
              Price Range: ${priceRange[0]} - ${priceRange[1]}
            </Label>
            <Slider value={priceRange} onValueChange={setPriceRange} max={50} min={0} step={1} className="w-full" />
          </div>

          {/* Categories */}
          <div>
            <Label className="text-sm font-medium mb-3 block">Category</Label>
            <div className="space-y-2">
              {categories.map((category) => (
                <div key={category} className="flex items-center space-x-2">
                  <Checkbox
                    id={category}
                    checked={selectedCategories.includes(category)}
                    onCheckedChange={(checked) => handleCategoryChange(category, checked as boolean)}
                  />
                  <Label htmlFor={category} className="text-sm">
                    {category}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Roast Level */}
          <div>
            <Label className="text-sm font-medium mb-3 block">Roast Level</Label>
            <div className="space-y-2">
              {roastLevels.map((roastLevel) => (
                <div key={roastLevel} className="flex items-center space-x-2">
                  <Checkbox
                    id={roastLevel}
                    checked={selectedRoastLevels.includes(roastLevel)}
                    onCheckedChange={(checked) => handleRoastLevelChange(roastLevel, checked as boolean)}
                  />
                  <Label htmlFor={roastLevel} className="text-sm">
                    {roastLevel}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Clear Filters */}
          <Button variant="outline" onClick={clearFilters} className="w-full bg-transparent">
            Clear All Filters
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
