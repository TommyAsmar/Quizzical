import React from "react"
import blobTopRight from "../assets/yellow-blob.svg"
import blobBottomLeft from "../assets/blue-blob.svg"

export default function Background() {
  return (
    <>
      <img
        src={blobTopRight}
        alt="blob top right"
        className="blob blob-top-right"
      />
      <img
        src={blobBottomLeft}
        alt="blob bottom left"
        className="blob blob-bottom-left"
      />
    </>
  )
}