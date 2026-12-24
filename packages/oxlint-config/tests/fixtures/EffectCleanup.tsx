import { useEffect, useState } from "react";

export function Leaky() {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => setWidth(1), 1000);
  }, []);

  useEffect(() => {
    const timeout = setTimeout(() => setWidth(2), 1000);
  }, []);

  useEffect(() => {
    const observer = new ResizeObserver(() => setWidth(3));
    observer.observe(document.body);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(() => setWidth(4));
    observer.observe(document.body);
  }, []);

  return width;
}

export function Clean() {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => setWidth(1), 1000);
    return () => clearInterval(interval);
  }, []);

  return width;
}
