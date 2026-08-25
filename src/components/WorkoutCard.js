import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  Pressable,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

/**
 * Reusable WorkoutCard Component
 * 
 * Props:
 * - image: string (image URL)
 * - title: string (workout title)
 * - duration: string (e.g. "30 min")
 * - calories: string (e.g. "320 kcal")
 * - category: string (e.g. "Gym", "Yoga")
 * - level: string (e.g. "Intermediate")
 * - onPress: function (navigation callback)
 * 
 * State:
 * - isFavorite: boolean (toggles between filled and unfilled heart icon independently for each card)
 */
export default function WorkoutCard({
  image,
  title,
  duration,
  calories,
  category,
  level,
  onPress,
}) {
  const [isFavorite, setIsFavorite] = useState(false);

  const toggleFavorite = (e) => {
    // Prevent event bubbling on web / pressable if applicable
    if (e && e.stopPropagation) {
      e.stopPropagation();
    }
    setIsFavorite((prev) => !prev);
  };

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.88}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`View details for ${title}`}
    >
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: image }}
          style={styles.cardImage}
          resizeMode="cover"
        />

        {/* Category Pill Tag */}
        {category && (
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>{category}</Text>
          </View>
        )}

        {/* Favourite Button (Driven by local state: isFavorite) */}
        <TouchableOpacity
          style={styles.favoriteBtn}
          activeOpacity={0.7}
          onPress={toggleFavorite}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          accessibilityRole="checkbox"
          accessibilityState={{ checked: isFavorite }}
          accessibilityLabel={`Toggle favourite for ${title}`}
        >
          <Ionicons
            name={isFavorite ? 'heart' : 'heart-outline'}
            size={22}
            color={isFavorite ? '#EF4444' : '#64748B'}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.cardContent}>
        {level && <Text style={styles.levelText}>{level.toUpperCase()}</Text>}
        <Text style={styles.cardTitle} numberOfLines={2}>
          {title}
        </Text>

        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <Ionicons name="time-outline" size={16} color="#0EA5E9" />
            <Text style={styles.metaText}>{duration}</Text>
          </View>

          <View style={styles.dotDivider} />

          <View style={styles.metaItem}>
            <Ionicons name="flame-outline" size={16} color="#F97316" />
            <Text style={styles.metaText}>{calories}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    marginBottom: 18,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    ...Platform.select({
      ios: {
        shadowColor: '#0F172A',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.07,
        shadowRadius: 10,
      },
      android: {
        elevation: 3,
      },
      web: {
        boxShadow: '0 4px 12px rgba(15, 23, 42, 0.06)',
      },
    }),
  },
  imageContainer: {
    position: 'relative',
    height: 185,
    width: '100%',
    backgroundColor: '#F1F5F9',
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  categoryBadge: {
    position: 'absolute',
    top: 14,
    left: 14,
    backgroundColor: 'rgba(15, 23, 42, 0.75)',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
    backdropFilter: 'blur(4px)',
  },
  categoryText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  favoriteBtn: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 4,
      },
      android: {
        elevation: 4,
      },
      web: {
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.12)',
      },
    }),
  },
  cardContent: {
    padding: 16,
  },
  levelText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#6366F1',
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#0F172A',
    lineHeight: 23,
    marginBottom: 10,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#475569',
    marginLeft: 5,
  },
  dotDivider: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#CBD5E1',
    marginHorizontal: 12,
  },
});
