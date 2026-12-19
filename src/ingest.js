import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf"
import {RecursiveCharacterTextSplitter} from "@langchain/textsplitters"
import { PineconeStore } from "@langchain/pinecone";
import { embeddings } from "./pinecone.js";
import { pineconeIndex,namespace } from "./pinecone.js";

//load pdf

const loader = new PDFLoader("data/company_policy.pdf");

const docs = await loader.load();

//chunks them

const splitter = new RecursiveCharacterTextSplitter({
    chunkSize : 500,
    chunkOverlap: 100
})

const chunks = await splitter.splitDocuments(docs)

// embeddings
// store in vector db

await PineconeStore.fromDocuments(chunks,embeddings,{
    pineconeIndex,
    namespace
})

console.log("all data stored in vector db")