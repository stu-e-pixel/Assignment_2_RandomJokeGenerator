import { useEffect, useState } from "react";
import { Box, Button} from "@mui/material";
import axios from "axios";
import type { typeJoke } from "../TypeScript/Interface";
import Uidata from "./Ui/Uidata";

function Home() {
  
  const [joke, setJoke] = useState<typeJoke | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const fetchdata = async () => {
    setLoading(true);
    try {
      const responce = await axios.get(
        `https://official-joke-api.appspot.com/random_joke`,
      );
      setJoke(responce.data);
    } catch (error: unknown) {
      console.log("error", error);
      setError(error instanceof Error ? error.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchdata();
  }, []);
  console.log("Joke", joke);
  console.log("error", error);
  console.log("loading", loading);

  return (
    <>
      {loading && (
        <Box
          sx={{
            textAlign: "center",
            fontSize: "18px",
            fontWeight: 500,
            color: "#555",
            mt: 3,
          }}
        >
          loading...
        </Box>
      )}
      {error && (
        <Box
          sx={{
            textAlign: "center",
            color: "red",
            fontWeight: 500,
            mt: 2,
          }}
        >
          {error}
        </Box>
      )}
      {joke && (
        <Uidata joke={joke}/>
      )}
      <Button
        variant="contained"
        onClick={fetchdata}
        sx={{
          display: "block",
          mx: "auto",
          mt: 2,
          px: 4,
          py: 1.2,
          borderRadius: 3,
          textTransform: "none",
          fontSize: "16px",
        }}
      >
        Click
      </Button>
    </>
  );
}

export default Home;
