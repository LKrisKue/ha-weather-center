"""Einrichtung: ein Klick. Wetterentität, Orte und Radar stellst du danach im Menüpunkt „Wetter“ ein."""

from __future__ import annotations

from typing import Any

import voluptuous as vol

from homeassistant.config_entries import ConfigFlow, ConfigFlowResult

from .const import CONF_WEATHER, DOMAIN, OPEN_METEO


class WeatherCenterConfigFlow(ConfigFlow, domain=DOMAIN):
    VERSION = 1

    async def async_step_user(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        await self.async_set_unique_id(DOMAIN)
        self._abort_if_unique_id_configured()
        if user_input is not None:
            # Die erste Wetterentität wird gleich vorgewählt, damit das Panel sofort etwas zeigt.
            states = self.hass.states.async_all("weather")
            options = {CONF_WEATHER: states[0].entity_id} if states else {CONF_WEATHER: OPEN_METEO}
            return self.async_create_entry(title="Wetter", data={}, options=options)
        return self.async_show_form(step_id="user", data_schema=vol.Schema({}))
