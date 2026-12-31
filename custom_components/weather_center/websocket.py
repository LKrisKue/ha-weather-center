"""WebSocket-Schnittstelle des Panels."""

from __future__ import annotations

from typing import Any

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback

from .const import DOMAIN


def _center(hass: HomeAssistant):
    for entry in hass.config_entries.async_entries(DOMAIN):
        if getattr(entry, "runtime_data", None) is not None:
            return entry.runtime_data
    return None


def _need(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]):
    center = _center(hass)
    if center is None:
        connection.send_error(msg["id"], "not_loaded", "Wetter ist nicht geladen")
    return center


@callback
def async_register_websocket(hass: HomeAssistant) -> None:
    for command in (ws_get, ws_save_settings, ws_find_warncell, ws_refresh, ws_place, ws_find_place):
        websocket_api.async_register_command(hass, command)


@websocket_api.websocket_command({vol.Required("type"): "weather_center/get"})
@callback
def ws_get(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    if (center := _need(hass, connection, msg)) is not None:
        connection.send_result(msg["id"], center.as_dict())


@websocket_api.require_admin
@websocket_api.websocket_command(
    {vol.Required("type"): "weather_center/save_settings", vol.Required("settings"): dict}
)
@callback
def ws_save_settings(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    if (center := _need(hass, connection, msg)) is None:
        return
    center.save_settings(msg["settings"])
    connection.send_result(msg["id"], center.as_dict())


@websocket_api.require_admin
@websocket_api.websocket_command({vol.Required("type"): "weather_center/find_warncell", vol.Required("query"): str})
@websocket_api.async_response
async def ws_find_warncell(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    if (center := _need(hass, connection, msg)) is None:
        return
    try:
        connection.send_result(msg["id"], {"cells": await center.async_find_warncell(msg["query"])})
    except Exception as err:  # noqa: BLE001
        connection.send_error(msg["id"], "lookup_failed", f"Suche fehlgeschlagen: {err}")


@websocket_api.websocket_command({vol.Required("type"): "weather_center/refresh"})
@websocket_api.async_response
async def ws_refresh(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    if (center := _need(hass, connection, msg)) is None:
        return
    await center.async_refresh(force=True)
    connection.send_result(msg["id"], center.as_dict())


@websocket_api.websocket_command({vol.Required("type"): "weather_center/place", vol.Required("place"): str})
@websocket_api.async_response
async def ws_place(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    if (center := _need(hass, connection, msg)) is None:
        return
    data = await center.async_place(msg["place"])
    if data is None:
        connection.send_error(msg["id"], "unknown_place", "Diesen Ort gibt es nicht mehr")
    else:
        connection.send_result(msg["id"], data)


@websocket_api.require_admin
@websocket_api.websocket_command({vol.Required("type"): "weather_center/find_place", vol.Required("query"): str})
@websocket_api.async_response
async def ws_find_place(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    if (center := _need(hass, connection, msg)) is None:
        return
    try:
        connection.send_result(msg["id"], {"places": await center.async_find_place(msg["query"])})
    except Exception as err:  # noqa: BLE001
        connection.send_error(msg["id"], "lookup_failed", f"Ortssuche fehlgeschlagen: {err}")
