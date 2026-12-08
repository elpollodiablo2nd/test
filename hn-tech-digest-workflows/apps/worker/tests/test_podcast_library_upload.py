import asyncio
from datetime import timedelta

import mistralai.workflows as workflows
from mistralai.workflows.testing import create_test_worker

from worker.workflows.podcast_library_upload import (
    LibraryUploadInput,
    PodcastLibraryUploadWorkflow,
    UploadedDocument,
    raw_file_url,
)

WORKFLOW_EXECUTION_TIMEOUT = timedelta(seconds=30)


def test_raw_file_url():
    url = raw_file_url("o", "r", "b", "dir/sub", "transcript-en.md")
    assert url == "https://raw.githubusercontent.com/o/r/b/dir/sub/transcript-en.md"


def test_input_defaults():
    model = LibraryUploadInput(library_id="lib-123")
    assert model.git_owner == "elpollodiablo2nd"
    assert model.git_repo == "test"
    assert model.git_branch == "vibe/podcast-voxtral-75b01f"
    assert "493ac394" in model.git_dir
    assert model.filenames == ["transcript-en.md", "transcript-fr.md"]
    assert model.name_prefix == ""


@workflows.activity(name="podcast-library-upload-documents")
async def mock_upload_documents(input: LibraryUploadInput) -> list[UploadedDocument]:
    return [
        UploadedDocument(
            filename=filename,
            document_id=f"doc-{index}",
            library_document_name=f"{input.name_prefix}{filename}",
            process_status="QUEUED",
            source_url=raw_file_url(
                input.git_owner, input.git_repo, input.git_branch, input.git_dir, filename
            ),
        )
        for index, filename in enumerate(input.filenames, start=1)
    ]


async def test_workflow_end_to_end_with_mocked_activity(temporal_env) -> None:
    async with create_test_worker(
        temporal_env,
        workflows=[PodcastLibraryUploadWorkflow],
        activities=[mock_upload_documents],
    ):
        handle = await temporal_env.client.start_workflow(
            "podcast-library-upload",
            {
                "library_id": "lib-123",
                "filenames": ["transcript-en.md", "transcript-fr.md"],
            },
            id="test-podcast-library-upload",
            task_queue="test-task-queue",
            execution_timeout=WORKFLOW_EXECUTION_TIMEOUT,
        )
        result = await asyncio.wait_for(handle.result(), timeout=45)
        assert result["library_id"] == "lib-123"
        assert [d["filename"] for d in result["documents"]] == [
            "transcript-en.md",
            "transcript-fr.md",
        ]
        assert result["documents"][0]["document_id"] == "doc-1"
        assert result["documents"][1]["document_id"] == "doc-2"
        assert "raw.githubusercontent.com" in result["documents"][0]["source_url"]
