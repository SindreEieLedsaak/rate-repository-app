import { View, StyleSheet, Pressable, ScrollView } from 'react-native';
import { Link } from 'react-router-native';
import Constants from 'expo-constants';
import Text from './Text';
import theme from '../theme';

const styles = StyleSheet.create({
  container: {
    paddingTop: Constants.statusBarHeight,
    backgroundColor: theme.colors.appBarBackground,
    paddingBottom: 15,
  },
  scrollView: {
    flexDirection: 'row',
    paddingHorizontal: 10,
  },
  tab: {
    paddingHorizontal: 10,
  },
});

const AppBarTab = ({ children, to }) => {
  return (
    <Link to={to} component={Pressable} style={styles.tab}>
      <Text
        color="white"
        fontWeight="bold"
        fontSize="subheading"
        style={{ color: theme.colors.white }}
      >
        {children}
      </Text>
    </Link>
  );
};

const AppBar = () => {
  return (
    <View style={styles.container}>
      <ScrollView horizontal style={styles.scrollView}>
        <AppBarTab to="/">Repositories</AppBarTab>
        <AppBarTab to="/signin">Sign in</AppBarTab>
      </ScrollView>
    </View>
  );
};

export default AppBar;

