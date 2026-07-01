import React, {useRef, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import PagerView from 'react-native-pager-view';

import styles from './styles';
import {onboardingData} from './data';
import OnboardingItem from './OnboardingItem';
import Pagination from './Pagination';

const {width} = Dimensions.get('window');

const OnboardingScreen = ({navigation}: any) => {
  const pagerRef = useRef<PagerView>(null);

  const [currentPage, setCurrentPage] = useState(0);

  const handleNext = () => {
    if (currentPage < onboardingData.length - 1) {
      pagerRef.current?.setPage(currentPage + 1);
    } else {
      navigation.replace('Location');
    }
  };

  const handleSkip = () => {
    navigation.replace('Location');
  };

  return (
    <View style={styles.container}>
      <PagerView
        ref={pagerRef}
        style={{flex: 1}}
        initialPage={0}
        onPageSelected={e =>
          setCurrentPage(e.nativeEvent.position)
        }>
        {onboardingData.map(item => (
          <View key={item.id} style={{width}}>
            <OnboardingItem item={item} />
          </View>
        ))}
      </PagerView>

      <View style={styles.footer}>
        <Pagination
          currentIndex={currentPage}
          total={onboardingData.length}
        />

        <View style={styles.buttons}>
          {currentPage !== onboardingData.length - 1 ? (
            <TouchableOpacity onPress={handleSkip}>
              <Text style={styles.skip}>Skip</Text>
            </TouchableOpacity>
          ) : (
            <View />
          )}

          <TouchableOpacity
            style={styles.nextButton}
            onPress={handleNext}>
            <Text style={styles.nextText}>
              {currentPage === onboardingData.length - 1
                ? 'Get Started'
                : 'Next'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default OnboardingScreen;