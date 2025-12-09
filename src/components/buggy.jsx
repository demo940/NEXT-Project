'use client';
import { useEffect, useState } from "react";

const BuggyComponent = () => {
  const [shouldCrash, setShouldCrash] = useState(false);

  useEffect(() => {
    setShouldCrash(true);
  }, []);

  if (shouldCrash) {
    throw new Error("I crashed!");
  }

  return <div>This will render first, then crash.</div>;
};

export default BuggyComponent;
