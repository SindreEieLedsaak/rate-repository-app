import { View, StyleSheet, Image, Pressable } from 'react-native';
import * as Linking from 'expo-linking';
import Text from './Text';
import theme from '../theme';

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.white,
    padding: 15,
  },
  topSection: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 4,
  },
  infoSection: {
    flex: 1,
    marginLeft: 15,
  },
  nameText: {
    marginBottom: 5,
  },
  descriptionText: {
    marginBottom: 5,
  },
  languageTag: {
    alignSelf: 'flex-start',
    backgroundColor: theme.colors.primary,
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 4,
    marginTop: 5,
  },
  statsSection: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    marginBottom: 5,
  },
  button: {
    backgroundColor: theme.colors.primary,
    padding: 15,
    borderRadius: 4,
    alignItems: 'center',
    marginTop: 15,
  },
  buttonText: {
    color: theme.colors.white,
    fontWeight: 'bold',
  },
});

const formatCount = (count) => {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}k`;
  }
  return count.toString();
};

const RepositoryItem = ({ repository, showGitHubLink }) => {
  const handlePress = () => {
    Linking.openURL(repository.url);
  };

  return (
    <View testID="repositoryItem" style={styles.container}>
      <View style={styles.topSection}>
        <Image
          style={styles.avatar}
          source={{ uri: repository.ownerAvatarUrl }}
        />
        <View style={styles.infoSection}>
          <Text
            style={styles.nameText}
            fontWeight="bold"
            fontSize="subheading"
          >
            {repository.fullName}
          </Text>
          <Text style={styles.descriptionText} color="textSecondary">
            {repository.description}
          </Text>
          <View style={styles.languageTag}>
            <Text style={{ color: theme.colors.white }}>{repository.language}</Text>
          </View>
        </View>
      </View>
      <View style={styles.statsSection}>
        <View style={styles.statItem}>
          <Text style={styles.statValue} fontWeight="bold">
            {formatCount(repository.stargazersCount)}
          </Text>
          <Text color="textSecondary">Stars</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statValue} fontWeight="bold">
            {formatCount(repository.forksCount)}
          </Text>
          <Text color="textSecondary">Forks</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statValue} fontWeight="bold">
            {formatCount(repository.reviewCount)}
          </Text>
          <Text color="textSecondary">Reviews</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statValue} fontWeight="bold">
            {formatCount(repository.ratingAverage)}
          </Text>
          <Text color="textSecondary">Rating</Text>
        </View>
      </View>
      {showGitHubLink && (
        <Pressable onPress={handlePress} style={styles.button}>
          <Text style={styles.buttonText}>Open in GitHub</Text>
        </Pressable>
      )}
    </View>
  );
};

export default RepositoryItem;
