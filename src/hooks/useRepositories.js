import { useQuery } from '@apollo/client/react';
import { GET_REPOSITORIES } from '../graphql/queries';

const useRepositories = () => {
  const { data, error, loading } = useQuery(GET_REPOSITORIES, {
    fetchPolicy: 'cache-and-network',
  });

  const repositories = data?.repositories
    ? data.repositories.edges.map((edge) => edge.node)
    : [];
  console.log ('repositories', repositories);
  return { repositories, loading, error };
};

export default useRepositories;

