import { useFetchSelectedColorName } from './useFetchSelectedColorName';

export const SelectedColorName = () => {
  const { loading, error, data } = useFetchSelectedColorName()


  if (loading) return <div>loading...</div>
  if (error) return <div>{error}</div>

  return (
    <div>
      {data}
    </div>
  );
}