"""Minimal probe: one activity that imports httpx inside, called from the entrypoint."""

from __future__ import annotations

import pydantic

import mistralai.workflows as workflows


class ProbeInput(pydantic.BaseModel):
    name: str = "probe"


@workflows.activity(name="probe-activity")
async def probe_activity(name: str) -> str:
    import httpx

    return f"hello {name}, httpx {httpx.__version__}"


@workflows.workflow.define(name="dk2-ft-probe", workflow_display_name="DK2 FT Probe")
class ProbeWorkflow:
    @workflows.workflow.entrypoint
    async def run(self, input: ProbeInput) -> str:
        return await probe_activity(input.name)
