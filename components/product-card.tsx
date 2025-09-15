"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Heart, Loader2 } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/contexts/cart-context";
import { motion } from "framer-motion";

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
  category: string;
  roastLevel: string;
}

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const { dispatch } = useCart();

  const handleAddToCart = () => {
    dispatch({ type: "ADD_ITEM", payload: product });
  };

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const handleImageError = () => {
    setImageError(true);
    setImageLoaded(true); // Stop loading state even if error
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5 }}
      className="group"
    >
      <Card className="hover:shadow-xl transition-all duration-500 overflow-hidden border-0 bg-card/50 backdrop-blur-sm">
        <CardContent className="p-0">
          {/* Product Image */}
          <div className="relative aspect-square overflow-hidden">
            {/* Loading Skeleton */}
            {!imageLoaded && (
              <div className="absolute inset-0 bg-gray-200 dark:bg-gray-700 animate-pulse flex items-center justify-center">
                <Loader2 className="w-8 h-8 text-gray-400 animate-spin" />
              </div>
            )}

            {/* Product Image */}
            <motion.img
              src={product.image}
              alt={product.name}
              className={`w-full h-full object-cover transition-opacity duration-300 ${
                imageLoaded ? "opacity-100" : "opacity-0"
              }`}
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.4 }}
              onLoad={handleImageLoad}
              onError={handleImageError}
            />

            {/* Fallback for image error */}
            {imageError && (
              <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-300 dark:from-gray-700 dark:to-gray-900 flex items-center justify-center">
                <div className="text-center p-4">
                  <Loader2 className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Image not available
                  </p>
                </div>
              </div>
            )}

            {/* Like Button */}
            <motion.button
              onClick={() => setIsLiked(!isLiked)}
              className="absolute top-3 right-3 p-2 bg-white/90 dark:bg-black/90 rounded-full shadow-lg backdrop-blur-sm z-10"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <Heart
                className={`w-4 h-4 transition-colors ${
                  isLiked
                    ? "fill-red-500 text-red-500"
                    : "text-gray-600 dark:text-gray-300"
                }`}
              />
            </motion.button>

            {/* Quick Add Overlay */}
            <motion.div
              className="absolute inset-0 bg-black/60 flex items-center justify-center"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                whileHover={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.1 }}
              >
                <Button
                  onClick={handleAddToCart}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg"
                  size="lg"
                  disabled={!imageLoaded} // Disable button while loading
                >
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Quick Add
                </Button>
              </motion.div>
            </motion.div>
          </div>

          {/* Product Info */}
          <div className="p-6">
            <div className="flex items-center justify-between mb-3">
              <motion.div whileHover={{ scale: 1.05 }}>
                <Badge variant="secondary" className="text-xs font-medium">
                  {product.category}
                </Badge>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }}>
                <Badge variant="outline" className="text-xs font-medium">
                  {product.roastLevel}
                </Badge>
              </motion.div>
            </div>

            <motion.h3
              className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors duration-300"
              whileHover={{ x: 2 }}
            >
              {product.name}
            </motion.h3>

            <p className="text-muted-foreground text-sm mb-4 line-clamp-2 leading-relaxed">
              {product.description}
            </p>

            <div className="flex items-center justify-between">
              <motion.span
                className="text-2xl font-bold text-primary"
                whileHover={{ scale: 1.05 }}
              >
                ${product.price}
              </motion.span>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  onClick={handleAddToCart}
                  size="sm"
                  className="shadow-md"
                  disabled={!imageLoaded} // Disable button while loading
                >
                  Add to Cart
                </Button>
              </motion.div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
