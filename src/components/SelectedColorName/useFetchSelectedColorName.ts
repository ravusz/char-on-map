import { useState, useEffect } from 'react'
import { useCharacterContext } from '../../contexts/CharacterContext/useCharacterContext';

const BASE_URL = "https://www.thecolorapi.com/id"

type ColorApiResponse = {
  name: {
    value: string;
    exact_match_name: boolean;
    closest_named_hex: string;
  };
};

export const useFetchSelectedColorName = () => {
  const { color } = useCharacterContext()
  const [data, setData] = useState<string | null>(null)
  const [error, setError] = useState<string | null>()
  const [loading, setLoading] = useState<boolean>(false)

  const fetchColorName = async (selectedColor: string) => {
    setLoading(true)
    setError(null)

    try {
      const response: ColorApiResponse = await (await fetch(`${BASE_URL}?hex=${selectedColor.replace(/^#/, "")}`)).json()

      setData(response.name.value)
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      setError("Failed to fetch color name")
    } finally {
      setLoading(false)
    }
  }


  useEffect(() => {
    if (!color) return;

    const debounce = setTimeout(() => {
      fetchColorName(color)
    }, 300)


    return () => {
      clearTimeout(debounce)
    }
  }, [color])

  return {
    data,
    error,
    loading
  }
}