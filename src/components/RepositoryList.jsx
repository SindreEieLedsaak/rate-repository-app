import React, { useState } from 'react';
import { FlatList, View, StyleSheet, Pressable } from 'react-native';
import { useNavigate } from 'react-router-native';
import { Picker } from '@react-native-picker/picker';
import { useDebounce } from 'use-debounce';
import RepositoryItem from './RepositoryItem';
import useRepositories from '../hooks/useRepositories';
import TextInput from './TextInput';

const styles = StyleSheet.create({
  separator: {
    height: 10,
  },
  headerContainer: {
    padding: 10,
    backgroundColor: '#e1e4e8',
  },
  searchInput: {
    backgroundColor: 'white',
    marginBottom: 10,
    borderRadius: 5,
  },
});

const ItemSeparator = () => <View style={styles.separator} />;

const RepositoryListHeader = ({
  orderBy,
  orderDirection,
  setOrder,
  searchQuery,
  setSearchQuery,
}) => {
  return (
    <View style={styles.headerContainer}>
      <TextInput
        style={styles.searchInput}
        placeholder="Filter repositories..."
        value={searchQuery}
        onChangeText={setSearchQuery}
      />
      <Picker
        selectedValue={`${orderBy}:${orderDirection}`}
        onValueChange={(itemValue) => {
          const [newOrderBy, newOrderDirection] = itemValue.split(':');
          setOrder(newOrderBy, newOrderDirection);
        }}
      >
        <Picker.Item label="Latest repositories" value="CREATED_AT:DESC" />
        <Picker.Item
          label="Highest rated repositories"
          value="RATING_AVERAGE:DESC"
        />
        <Picker.Item
          label="Lowest rated repositories"
          value="RATING_AVERAGE:ASC"
        />
      </Picker>
    </View>
  );
};

export class RepositoryListContainer extends React.Component {
  renderHeader = () => {
    const {
      orderBy,
      orderDirection,
      setOrder,
      searchQuery,
      setSearchQuery,
    } = this.props;

    return (
      <RepositoryListHeader
        orderBy={orderBy}
        orderDirection={orderDirection}
        setOrder={setOrder}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />
    );
  };

  render() {
    const { repositories, onRepositoryPress } = this.props;
    const repositoryNodes = repositories
      ? repositories.edges.map((edge) => edge.node)
      : [];

    return (
      <FlatList
        data={repositoryNodes}
        ItemSeparatorComponent={ItemSeparator}
        renderItem={({ item }) => (
          <Pressable onPress={() => onRepositoryPress(item.id)}>
            <RepositoryItem repository={item} />
          </Pressable>
        )}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={this.renderHeader}
      />
    );
  }
}

const RepositoryList = () => {
  const [orderBy, setOrderBy] = useState('CREATED_AT');
  const [orderDirection, setOrderDirection] = useState('DESC');
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearchQuery] = useDebounce(searchQuery, 500);

  const { repositories } = useRepositories({
    orderBy,
    orderDirection,
    searchKeyword: debouncedSearchQuery,
  });
  const navigate = useNavigate();

  const setOrder = (newOrderBy, newOrderDirection) => {
    setOrderBy(newOrderBy);
    setOrderDirection(newOrderDirection);
  };

  return (
    <RepositoryListContainer
      repositories={repositories}
      onRepositoryPress={(id) => navigate(`/repository/${id}`)}
      orderBy={orderBy}
      orderDirection={orderDirection}
      setOrder={setOrder}
      searchQuery={searchQuery}
      setSearchQuery={setSearchQuery}
    />
  );
};

export default RepositoryList;
