 export const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [pending, setPending] = useState(null);
  const [error, setError] = useState(null);

 fetchData = async () => {
    setPending(true)
    try {
   const data=await axios.get(url)
   setData(data)

    } catch (err){
        setError(err.message)
     console.log(err)
    }finally {
        setPending(falsse)
      };
    
      useEffect(()=>{
      fetchData()
      },[url])
  };

  return { data, error, pending };
};
