import asyncio
from datetime import timedelta

import pydantic

import mistralai.workflows as workflows
from mistralai.workflows.plugins.mistralai import get_mistral_client
from worker.workflows.podcast_fr_en_voxtral import retry_api_call

DEFAULT_GIT_DIR = (
    "podcast-fr-en-voxtral-output/"
    "thomas-baigneres-olvid-concurrencer-whatsapp-san-493ac394"
)
DEFAULT_FILENAMES = ["transcript-en.md", "transcript-fr.md"]


class LibraryUploadInput(pydantic.BaseModel):
    library_id: str
    git_owner: str = "elpollodiablo2nd"
    git_repo: str = "test"
    git_branch: str = "vibe/podcast-voxtral-75b01f"
    git_dir: str = DEFAULT_GIT_DIR
    filenames: list[str] = DEFAULT_FILENAMES
    name_prefix: str = ""


class UploadedDocument(pydantic.BaseModel):
    filename: str
    document_id: str
    library_document_name: str
    process_status: str
    source_url: str


class LibraryUploadResult(pydantic.BaseModel):
    library_id: str
    documents: list[UploadedDocument]


def raw_file_url(
    git_owner: str, git_repo: str, git_branch: str, git_dir: str, filename: str
) -> str:
    base = f"https://raw.githubusercontent.com/{git_owner}/{git_repo}/{git_branch}/{git_dir}"
    return f"{base}/{filename}"


@workflows.activity(
    name="podcast-library-upload-documents",
    start_to_close_timeout=timedelta(seconds=900),
    retry_policy_max_attempts=5,
    retry_policy_backoff_coefficient=2.0,
)
async def upload_documents_to_library(input: LibraryUploadInput) -> list[UploadedDocument]:
    import httpx

    client = get_mistral_client()
    uploaded: list[UploadedDocument] = []
    async with httpx.AsyncClient(timeout=120.0, follow_redirects=True) as http:
        for filename in input.filenames:
            url = raw_file_url(
                input.git_owner, input.git_repo, input.git_branch, input.git_dir, filename
            )
            response = await retry_api_call(
                lambda: http.get(url, headers={"User-Agent": "podcast-library-upload/1.0"})
            )
            response.raise_for_status()
            content = response.content
            document_name = f"{input.name_prefix}{filename}"

            def _upload() -> object:
                return client.beta.libraries.documents.upload(
                    library_id=input.library_id,
                    file={"file_name": document_name, "content": content},
                )

            doc = await retry_api_call(lambda: asyncio.to_thread(_upload))
            uploaded.append(
                UploadedDocument(
                    filename=filename,
                    document_id=doc.id,
                    library_document_name=doc.name,
                    process_status=str(doc.process_status),
                    source_url=url,
                )
            )
    return uploaded


@workflows.workflow.define(
    name="podcast-library-upload",
    workflow_description=(
        "Upload files committed on a git branch (fetched from raw.githubusercontent.com) "
        "into a Mistral document library via client.beta.libraries.documents.upload. Used to "
        "store the EN/FR transcripts produced by the podcast-fr-en-voxtral workflow."
    ),
    on_behalf_of=True,
)
class PodcastLibraryUploadWorkflow:
    @workflows.workflow.entrypoint
    async def run(self, input: LibraryUploadInput) -> LibraryUploadResult:
        documents = await upload_documents_to_library(input)
        return LibraryUploadResult(library_id=input.library_id, documents=documents)
