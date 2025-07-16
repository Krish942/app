import React, { useRef } from 'react';
import { View, ScrollView, Pressable } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

interface Props {
  children: React.ReactNode;
  scrollAmount?: number; // default 150
  containerClassName?: string;
  scrollViewClassName?: string;
}

const HorizontalScrollWithNav: React.FC<Props> = ({
  children,
  scrollAmount = 150,
  containerClassName = '',
  scrollViewClassName = '',
}) => {
  const scrollRef = useRef<ScrollView>(null);
  let currentX = 0;

  const scrollBy = (offset: number) => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ x: offset, animated: true });
    }
  };

  return (
    <View className={`flex-row items-center ${containerClassName}`}>
      {/* Left Arrow */}
      <Pressable
        className="m-1 p-1 border border-gray-300 rounded-full"
        onPress={() => {
          currentX = Math.max(0, currentX - scrollAmount);
          scrollBy(currentX);
        }}
      >
        <FontAwesome name="chevron-left" size={12} color="#6b7280" />
      </Pressable>

      {/* Scrollable Content */}
      <ScrollView
        ref={scrollRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        className={`flex-1 ${scrollViewClassName}`}
        onScroll={e => {
          currentX = e.nativeEvent.contentOffset.x;
        }}
        scrollEventThrottle={16}
      >
        {children}
      </ScrollView>

      {/* Right Arrow */}
      <Pressable
        className="m-1 p-1 border border-gray-300 rounded-full"
        onPress={() => {
          currentX = currentX + scrollAmount;
          scrollBy(currentX);
        }}
      >
        <FontAwesome name="chevron-right" size={12} color="#6b7280" />
      </Pressable>
    </View>
  );
};

export default HorizontalScrollWithNav;