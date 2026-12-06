// Source: HUD NSPIRE HCV/PBV Inspection Checklist (hud.gov). Severities: LT, S, M, L by area.
const CHECKLIST=[
{
"s": "Address and Signage",
"d": "Address, signage, or building identification codes are broken, illegible, or not visible.",
"u": "",
"i": "",
"o": "M",
"a": false
},
{
"s": "Bathtub and Shower",
"d": "Only 1 bathtub or shower is present and it is inoperable or does not drain.",
"u": "S",
"i": "L",
"o": "",
"a": false
},
{
"s": "Bathtub and Shower",
"d": "A bathtub or shower is inoperable or does not drain and at least 1 bathtub or shower is present elsewhere that is operational.",
"u": "M",
"i": "L",
"o": "",
"a": false
},
{
"s": "Bathtub and Shower",
"d": "Bathtub component or shower component is damaged, inoperable, or missing such that it may limit the resident's ability to maintain personal hygiene.",
"u": "M",
"i": "L",
"o": "",
"a": false
},
{
"s": "Bathtub and Shower",
"d": "Bathtub component or shower component is damaged, inoperable, or missing and it does not limit the resident's ability to maintain personal hygiene.",
"u": "L",
"i": "",
"o": "",
"a": false
},
{
"s": "Bathtub and Shower",
"d": "Bathtub or shower cannot be used in private.",
"u": "M",
"i": "M",
"o": "",
"a": true
},
{
"s": "Cabinet and Storage",
"d": "Food storage space is not present.",
"u": "M",
"i": "",
"o": "",
"a": true
},
{
"s": "Cabinet and Storage",
"d": "Storage component is damaged, inoperable, or missing.",
"u": "M",
"i": "L",
"o": "",
"a": false
},
{
"s": "Call-For-Aid System",
"d": "System is blocked, or pull cord is higher than 6 inches off the floor.",
"u": "LT",
"i": "LT",
"o": "",
"a": false
},
{
"s": "Call-For-Aid System",
"d": "System does not function properly.",
"u": "LT",
"i": "LT",
"o": "",
"a": false
},
{
"s": "Carbon Monoxide",
"d": "Carbon monoxide alarm is missing, not installed, or not installed in a proper location.",
"u": "LT",
"i": "",
"o": "",
"a": false
},
{
"s": "Carbon Monoxide",
"d": "Carbon monoxide alarm is obstructed.",
"u": "LT",
"i": "LT",
"o": "",
"a": false
},
{
"s": "Carbon Monoxide",
"d": "Carbon monoxide alarm does not produce an audio or visual alarm when tested.",
"u": "LT",
"i": "LT",
"o": "",
"a": false
},
{
"s": "Ceiling",
"d": "Ceiling has an unstable surface.",
"u": "M",
"i": "M",
"o": "",
"a": false
},
{
"s": "Ceiling",
"d": "Ceiling has a hole.",
"u": "M",
"i": "M",
"o": "",
"a": false
},
{
"s": "Ceiling",
"d": "Ceiling component(s) is not functionally adequate.",
"u": "S",
"i": "S",
"o": "",
"a": false
},
{
"s": "Chimney",
"d": "A visually accessible chimney, flue, or firebox connected to a fireplace or wood-burning appliance is incomplete or damaged such that it may not safely contain fire and convey smoke and combustion gases to the exterior.",
"u": "LT",
"i": "LT",
"o": "LT",
"a": false
},
{
"s": "Chimney",
"d": "Chimney exhibits signs of structural failure.",
"u": "",
"i": "",
"o": "LT",
"a": false
},
{
"s": "Clothes Dryer Exhaust Ventilation",
"d": "Electric dryer transition duct is detached or missing.",
"u": "LT",
"i": "LT",
"o": "",
"a": false
},
{
"s": "Clothes Dryer Exhaust Ventilation",
"d": "Gas dryer transition duct is detached or missing.",
"u": "LT",
"i": "LT",
"o": "",
"a": false
},
{
"s": "Clothes Dryer Exhaust Ventilation",
"d": "Electric dryer exhaust ventilation system has restricted airflow.",
"u": "LT",
"i": "LT",
"o": "LT",
"a": false
},
{
"s": "Clothes Dryer Exhaust Ventilation",
"d": "Dryer transition duct is constructed of unsuitable material.",
"u": "LT",
"i": "LT",
"o": "",
"a": false
},
{
"s": "Clothes Dryer Exhaust Ventilation",
"d": "Gas dryer exhaust ventilation system has restricted airflow.",
"u": "LT",
"i": "LT",
"o": "LT",
"a": false
},
{
"s": "Clothes Dryer Exhaust Ventilation",
"d": "Exterior dryer vent cover, cap, or a component thereof is missing.",
"u": "",
"i": "",
"o": "L",
"a": false
},
{
"s": "Cooking Appliance",
"d": "Cooking range, cooktop, or oven does not ignite or produce heat.",
"u": "S",
"i": "L",
"o": "",
"a": false
},
{
"s": "Cooking Appliance",
"d": "Cooking range, cooktop, or oven component is damaged or missing such that the device is unsafe for use.",
"u": "M",
"i": "M",
"o": "",
"a": false
},
{
"s": "Cooking Appliance",
"d": "Primary cooking appliance is missing.",
"u": "M",
"i": "",
"o": "",
"a": true
},
{
"s": "Cooking Appliance",
"d": "A microwave is the primary cooking appliance and it is damaged.",
"u": "S",
"i": "",
"o": "",
"a": false
},
{
"s": "Cooking Appliance",
"d": "A burner does not produce heat, but at least 1 other burner is present on the cooking range or cooktop and does produce heat.",
"u": "M",
"i": "M",
"o": "",
"a": false
},
{
"s": "Door - Entry",
"d": "Entry door will not open.",
"u": "M",
"i": "M",
"o": "",
"a": false
},
{
"s": "Door - Entry",
"d": "Entry door will not close.",
"u": "S",
"i": "M",
"o": "",
"a": false
},
{
"s": "Door - Entry",
"d": "Entry door self-closing mechanism is damaged, inoperable, or missing.",
"u": "S",
"i": "M",
"o": "",
"a": false
},
{
"s": "Door - Entry",
"d": "Hole, split, or crack that penetrates completely through entry door.",
"u": "M",
"i": "M",
"o": "",
"a": false
},
{
"s": "Door - Entry",
"d": "Entry door is missing.",
"u": "LT",
"i": "S",
"o": "",
"a": false
},
{
"s": "Door - Entry",
"d": "Entry door surface is delaminated or separated.",
"u": "M",
"i": "M",
"o": "",
"a": false
},
{
"s": "Door - Entry",
"d": "Entry door frame, threshold, or trim is damaged or missing.",
"u": "M",
"i": "M",
"o": "",
"a": false
},
{
"s": "Door - Entry",
"d": "Entry door seal, gasket, or stripping is damaged, inoperable, or missing.",
"u": "M",
"i": "M",
"o": "",
"a": false
},
{
"s": "Door - Entry",
"d": "Entry door component is damaged, inoperable, or missing and it does not limit the door’s ability to provide privacy or protection from weather or infestation.",
"u": "L",
"i": "L",
"o": "",
"a": false
},
{
"s": "Door - Entry",
"d": "Entry door cannot be secured.",
"u": "S",
"i": "M",
"o": "",
"a": false
},
{
"s": "Door - Fire",
"d": "Fire labeled door does not open.",
"u": "S",
"i": "S",
"o": "",
"a": false
},
{
"s": "Door - Fire",
"d": "Fire labeled door does not close and latch or the self-closing hardware is damaged or missing such that the door does not self-close and latch.",
"u": "S",
"i": "S",
"o": "",
"a": false
},
{
"s": "Door - Fire",
"d": "Fire labeled door assembly has a hole of any size or is damaged such that its integrity may be compromised.",
"u": "S",
"i": "S",
"o": "",
"a": false
},
{
"s": "Door - Fire",
"d": "Fire labeled door seal or gasket is damaged or missing.",
"u": "S",
"i": "S",
"o": "",
"a": false
},
{
"s": "Door - Fire",
"d": "An object is present that may prevent the fire labeled door from closing and latching or self-closing and latching.",
"u": "S",
"i": "S",
"o": "",
"a": false
},
{
"s": "Door - Fire",
"d": "Fire labeled door cannot be secured.",
"u": "S",
"i": "M",
"o": "",
"a": false
},
{
"s": "Door - Fire",
"d": "Fire labeled door is missing.",
"u": "LT",
"i": "LT",
"o": "",
"a": false
},
{
"s": "Door - General",
"d": "A passage door does not open.",
"u": "M",
"i": "M",
"o": "",
"a": false
},
{
"s": "Door - General",
"d": "A passage door component is damaged, inoperable, or missing and the door is not functionally adequate.",
"u": "L",
"i": "L",
"o": "",
"a": false
},
{
"s": "Door - General",
"d": "A door that is not intended to permit access between rooms has a damaged, inoperable, or missing",
"u": "L",
"i": "",
"o": "",
"a": false
},
{
"s": "Door - General",
"d": "An exterior door component is damaged, inoperable, or missing.",
"u": "",
"i": "",
"o": "M",
"a": false
},
{
"s": "Drain",
"d": "Drain is fully blocked.",
"u": "M",
"i": "M",
"o": "M",
"a": false
},
{
"s": "Egress",
"d": "Obstructed means of egress.",
"u": "LT",
"i": "LT",
"o": "LT",
"a": false
},
{
"s": "Egress",
"d": "Sleeping room is located on the 3rd floor or below and has an obstructed rescue opening.",
"u": "LT",
"i": "",
"o": "",
"a": false
},
{
"s": "Egress",
"d": "Fire escape access is obstructed.",
"u": "LT",
"i": "",
"o": "",
"a": false
},
{
"s": "Electrical - Conductor, Outlet, and Switch",
"d": "Outlet or switch is damaged.",
"u": "LT",
"i": "LT",
"o": "LT",
"a": false
},
{
"s": "Electrical - Conductor, Outlet, and Switch",
"d": "Testing indicates a three-pronged outlet is not properly wired or grounded.",
"u": "S",
"i": "S",
"o": "S",
"a": false
},
{
"s": "Electrical - Conductor, Outlet, and Switch",
"d": "Outlet does not have visible damage and testing indicates it is not energized.",
"u": "S",
"i": "S",
"o": "S",
"a": false
},
{
"s": "Electrical - Conductor, Outlet, and Switch",
"d": "Exposed electrical conductor.",
"u": "LT",
"i": "LT",
"o": "LT",
"a": false
},
{
"s": "Electrical - Conductor, Outlet, and Switch",
"d": "Water is currently in contact with an electrical conductor.",
"u": "LT",
"i": "LT",
"o": "",
"a": false
},
{
"s": "Electrical - GFCI/AFCI",
"d": "GFCI outlet or GFCI breaker is not visibly damaged and the test or reset button is inoperable.",
"u": "S",
"i": "S",
"o": "S",
"a": false
},
{
"s": "Electrical - GFCI/AFCI",
"d": "AFCI outlet or AFCI breaker is not visibly damaged and the test or reset button is inoperable.",
"u": "S",
"i": "S",
"o": "S",
"a": false
},
{
"s": "Electrical - GFCI/AFCI",
"d": "An unprotected outlet is present within six feet of a water source.",
"u": "S",
"i": "S",
"o": "S",
"a": true
},
{
"s": "Electrical - Service Panel",
"d": "Electrical service panel is not readily accessible.",
"u": "M",
"i": "M",
"o": "M",
"a": false
},
{
"s": "Electrical - Service Panel",
"d": "The overcurrent protection device is damaged.",
"u": "LT",
"i": "LT",
"o": "LT",
"a": false
},
{
"s": "Electrical - Service Panel",
"d": "The overcurrent protection device is contaminated.",
"u": "S",
"i": "S",
"o": "S",
"a": false
},
{
"s": "Elevator",
"d": "Elevator is inoperable.",
"u": "",
"i": "M",
"o": "",
"a": false
},
{
"s": "Elevator",
"d": "Elevator door does not fully open and close.",
"u": "",
"i": "M",
"o": "",
"a": false
},
{
"s": "Elevator",
"d": "Elevator cab is not level with the floor.",
"u": "",
"i": "M",
"o": "",
"a": false
},
{
"s": "Elevator",
"d": "Safety edge device has malfunctioned or is inoperable.",
"u": "",
"i": "M",
"o": "",
"a": false
},
{
"s": "Exit Sign",
"d": "Exit sign is damaged, missing, obstructed, or not adequately illuminated.",
"u": "",
"i": "LT",
"o": "LT",
"a": false
},
{
"s": "Fence and Gate",
"d": "Fence component is missing.",
"u": "",
"i": "",
"o": "M",
"a": false
},
{
"s": "Fence and Gate",
"d": "Gate does not open, close, latch, or lock.",
"u": "",
"i": "",
"o": "M",
"a": false
},
{
"s": "Fence and Gate",
"d": "Fence demonstrates signs of collapse.",
"u": "",
"i": "",
"o": "M",
"a": false
},
{
"s": "Fire Escape",
"d": "Fire escape component is damaged or missing.",
"u": "",
"i": "",
"o": "LT",
"a": false
},
{
"s": "Fire Extinguisher",
"d": "Fire extinguisher pressure gauge reads over or under-charged.",
"u": "LT",
"i": "LT",
"o": "LT",
"a": false
},
{
"s": "Fire Extinguisher",
"d": "Fire extinguisher service tag is missing, illegible, or expired.",
"u": "LT",
"i": "LT",
"o": "LT",
"a": false
},
{
"s": "Fire Extinguisher",
"d": "Fire extinguisher is damaged or missing.",
"u": "LT",
"i": "LT",
"o": "LT",
"a": false
},
{
"s": "Flammable and Combustible Item",
"d": "Flammable or combustible item is on or within 3 feet of an appliance that provides heat for thermal comfort or a fuel-burning water heater. OR Improperly stored chemicals.",
"u": "LT",
"i": "LT",
"o": "LT",
"a": false
},
{
"s": "Floor",
"d": "Floor substrate is exposed.",
"u": "M",
"i": "M",
"o": "",
"a": false
},
{
"s": "Floor",
"d": "Floor component(s) is not functionally adequate.",
"u": "M",
"i": "M",
"o": "",
"a": false
},
{
"s": "Food Preparation Area",
"d": "Food preparation area is not present.",
"u": "M",
"i": "",
"o": "",
"a": true
},
{
"s": "Food Preparation Area",
"d": "Food preparation area is damaged or is not functionally adequate.",
"u": "M",
"i": "M",
"o": "",
"a": false
},
{
"s": "Foundation",
"d": "Foundation is cracked.",
"u": "M",
"i": "M",
"o": "M",
"a": false
},
{
"s": "Foundation",
"d": "Foundation has exposed rebar or foundation is spalling, flaking, or chipping.",
"u": "M",
"i": "M",
"o": "M",
"a": false
},
{
"s": "Foundation",
"d": "Foundation is infiltrated by water.",
"u": "M",
"i": "M",
"o": "",
"a": false
},
{
"s": "Foundation",
"d": "Foundation support post, column, beam, or girder is damaged.",
"u": "M",
"i": "M",
"o": "M",
"a": false
},
{
"s": "Foundation",
"d": "Foundation vent cover is missing or damaged.",
"u": "",
"i": "",
"o": "M",
"a": false
},
{
"s": "Garage Door",
"d": "Garage door has a hole.",
"u": "M",
"i": "M",
"o": "M",
"a": false
},
{
"s": "Garage Door",
"d": "Garage door does not open, close, or remain open or closed.",
"u": "M",
"i": "M",
"o": "M",
"a": false
},
{
"s": "Grab Bar",
"d": "Grab bar is not secure.",
"u": "M",
"i": "M",
"o": "",
"a": false
},
{
"s": "Guardrail",
"d": "Guardrail is missing or not installed.",
"u": "LT",
"i": "LT",
"o": "LT",
"a": true
},
{
"s": "Guardrail",
"d": "Guardrail is not functionally adequate.",
"u": "LT",
"i": "LT",
"o": "LT",
"a": false
},
{
"s": "Handrail",
"d": "Handrail is missing.",
"u": "M",
"i": "M",
"o": "M",
"a": false
},
{
"s": "Handrail",
"d": "Handrail is not secure.",
"u": "M",
"i": "M",
"o": "M",
"a": false
},
{
"s": "Handrail",
"d": "Handrail is not functionally adequate.",
"u": "M",
"i": "M",
"o": "M",
"a": false
},
{
"s": "Handrail",
"d": "Handrail is not installed where required.",
"u": "",
"i": "L",
"o": "L",
"a": false
},
{
"s": "Heating, Ventilation, and Air Conditioning (HVAC)",
"d": "The inspection date is on or between October 1 and March 31 and the permanently installed heating source is not working or the permanently installed heating source is working and the interior temperature is below 64 degrees Fahrenheit.",
"u": "LT",
"i": "",
"o": "",
"a": true
},
{
"s": "Heating, Ventilation, and Air Conditioning (HVAC)",
"d": "The inspection date is on or between October 1 and March 31 and the permanently installed heating source is working and the interior temperature is 64 to 67.9 degrees Fahrenheit.",
"u": "S",
"i": "",
"o": "",
"a": true
},
{
"s": "Heating, Ventilation, and Air Conditioning (HVAC)",
"d": "Air conditioning system or device is not operational.",
"u": "M",
"i": "L",
"o": "",
"a": false
},
{
"s": "Heating, Ventilation, and Air Conditioning (HVAC)",
"d": "Unvented space heater that burns gas, oil, or kerosene is present.",
"u": "LT",
"i": "LT",
"o": "",
"a": true
},
{
"s": "Heating, Ventilation, and Air Conditioning (HVAC)",
"d": "Combustion chamber cover or gas shutoff valve is missing from a fuel burning heating appliance.",
"u": "LT",
"i": "LT",
"o": "",
"a": false
},
{
"s": "Heating, Ventilation, and Air Conditioning (HVAC)",
"d": "Heating system or device safety shield is damaged or missing.",
"u": "S",
"i": "S",
"o": "",
"a": false
},
{
"s": "Heating, Ventilation, and Air Conditioning (HVAC)",
"d": "The inspection date is on or between April 1 and September 30 and a permanently installed heating source is damaged, inoperable, missing, or not installed.",
"u": "M",
"i": "M",
"o": "",
"a": true
},
{
"s": "Heating, Ventilation, and Air Conditioning (HVAC)",
"d": "Fuel burning heating system or device exhaust vent is misaligned, blocked, disconnected, improperly connected, damaged, or missing.",
"u": "LT",
"i": "LT",
"o": "LT",
"a": false
},
{
"s": "Heating, Ventilation, and Air Conditioning (HVAC)",
"d": "The inspection date is on or between October 1 and March 31 and the permanently installed heating source is inoperable.",
"u": "",
"i": "M",
"o": "",
"a": false
},
{
"s": "Infestation",
"d": "Evidence of cockroaches.",
"u": "M",
"i": "M",
"o": "",
"a": false
},
{
"s": "Infestation",
"d": "Extensive cockroach infestation.",
"u": "S",
"i": "M",
"o": "",
"a": false
},
{
"s": "Infestation",
"d": "Evidence of bedbugs.",
"u": "M",
"i": "M",
"o": "",
"a": false
},
{
"s": "Infestation",
"d": "Extensive bedbug infestation.",
"u": "S",
"i": "M",
"o": "",
"a": false
},
{
"s": "Infestation",
"d": "Evidence of mice.",
"u": "M",
"i": "M",
"o": "",
"a": false
},
{
"s": "Infestation",
"d": "Extensive mouse infestation.",
"u": "S",
"i": "M",
"o": "",
"a": false
},
{
"s": "Infestation",
"d": "Evidence of rats.",
"u": "M",
"i": "M",
"o": "M",
"a": false
},
{
"s": "Infestation",
"d": "Extensive rat infestation.",
"u": "S",
"i": "S",
"o": "",
"a": false
},
{
"s": "Infestation",
"d": "Evidence of other pests.",
"u": "M",
"i": "M",
"o": "",
"a": false
},
{
"s": "Leak - Gas/Oil",
"d": "Natural gas, propane, or oil leak.",
"u": "LT",
"i": "LT",
"o": "LT",
"a": false
},
{
"s": "Leak - Sewage System",
"d": "Blocked sewage system.",
"u": "S",
"i": "S",
"o": "S",
"a": false
},
{
"s": "Leak - Sewage System",
"d": "Leak in sewage system.",
"u": "S",
"i": "S",
"o": "S",
"a": false
},
{
"s": "Leak - Sewage System",
"d": "Cap to the cleanout or pump cover is detached or missing.",
"u": "M",
"i": "M",
"o": "M",
"a": false
},
{
"s": "Leak - Sewage System",
"d": "Cleanout cap or riser is damaged.",
"u": "M",
"i": "M",
"o": "M",
"a": false
},
{
"s": "Leak - Water",
"d": "Environmental water intrusion.",
"u": "M",
"i": "M",
"o": "",
"a": false
},
{
"s": "Leak - Water",
"d": "Plumbing leak.",
"u": "M",
"i": "M",
"o": "L",
"a": false
},
{
"s": "Leak - Water",
"d": "Fluid is leaking from the sprinkler assembly.",
"u": "M",
"i": "M",
"o": "L",
"a": false
},
{
"s": "Lighting - Auxiliary",
"d": "Auxiliary lighting is damaged, missing, or fails to illuminate when tested.",
"u": "",
"i": "S",
"o": "S",
"a": false
},
{
"s": "Lighting - Exterior",
"d": "A permanently installed light fixture is damaged, inoperable, missing, or not secure.",
"u": "",
"i": "",
"o": "M",
"a": false
},
{
"s": "Lighting - Interior",
"d": "A permanently installed light fixture is inoperable.",
"u": "M",
"i": "M",
"o": "",
"a": false
},
{
"s": "Lighting - Interior",
"d": "A permanently installed light fixture is not secure.",
"u": "M",
"i": "M",
"o": "",
"a": false
},
{
"s": "Lighting - Interior",
"d": "At least one (1) permanently installed light fixture is not present in the kitchen and bathroom.",
"u": "M",
"i": "M",
"o": "",
"a": true
},
{
"s": "Litter",
"d": "Litter is accumulated in an undesignated area.",
"u": "",
"i": "M",
"o": "L",
"a": false
},
{
"s": "Minimum Electrical and Lighting",
"d": "At least two (2) working outlets are not present within each habitable room. OR At least one (1) working outlet and one (1) permanently installed light fixture is not present within each habitable room.",
"u": "M",
"i": "",
"o": "",
"a": true
},
{
"s": "Mold-Like Substance",
"d": "Presence of mold-like substance at moderate levels is observed visually.",
"u": "M",
"i": "L",
"o": "",
"a": false
},
{
"s": "Mold-Like Substance",
"d": "Presence of mold-like substance at high levels is observed visually.",
"u": "S",
"i": "M",
"o": "",
"a": false
},
{
"s": "Mold-Like Substance",
"d": "Presence of mold-like substance at extremely high levels is observed visually.",
"u": "LT",
"i": "S",
"o": "",
"a": false
},
{
"s": "Mold-Like Substance",
"d": "Elevated moisture level.",
"u": "M",
"i": "L",
"o": "",
"a": false
},
{
"s": "Parking Lot",
"d": "Parking lot has any one pothole that is 4 inches deep and 1 square foot or greater.",
"u": "",
"i": "",
"o": "M",
"a": false
},
{
"s": "Parking Lot",
"d": "Parking lot has ponding.",
"u": "",
"i": "",
"o": "M",
"a": false
},
{
"s": "Potential Lead-Based Paint Hazards - Visual Assessment",
"d": "Paint in a Unit or Inside the target property is deteriorated – below the level required for lead-safe work practices by a lead-certified firm or for passing clearance.",
"u": "M",
"i": "M",
"o": "",
"a": false
},
{
"s": "Potential Lead-Based Paint Hazards - Visual Assessment",
"d": "Paint in a Unit or Inside the target property is deteriorated – above the level required for lead-safe work practices by a lead-certified firm and passing clearance.",
"u": "S",
"i": "S",
"o": "",
"a": false
},
{
"s": "Potential Lead-Based Paint Hazards - Visual Assessment",
"d": "Paint Outside on a target property is deteriorated – below the level required for lead-safe work practices by a lead-certified firm or for passing clearance.",
"u": "",
"i": "",
"o": "M",
"a": false
},
{
"s": "Potential Lead-Based Paint Hazards - Visual Assessment",
"d": "Paint Outside on a target property is deteriorated – above the level required for lead-safe work practices by a lead-certified firm and passing clearance.",
"u": "",
"i": "",
"o": "S",
"a": false
},
{
"s": "Private Roads and Driveways",
"d": "Road or driveway access to the property is blocked or impassable for vehicles.",
"u": "",
"i": "",
"o": "S",
"a": false
},
{
"s": "Private Roads and Driveways",
"d": "Road or driveway has any one pothole that is 4 inches deep and 1 square foot or greater.",
"u": "",
"i": "",
"o": "M",
"a": false
},
{
"s": "Refrigerator",
"d": "Refrigerator is inoperable such that it may be unable to safely and adequately store food.",
"u": "M",
"i": "M",
"o": "",
"a": false
},
{
"s": "Refrigerator",
"d": "Refrigerator component is damaged such that it impacts functionality.",
"u": "M",
"i": "M",
"o": "",
"a": false
},
{
"s": "Refrigerator",
"d": "Refrigerator is missing.",
"u": "M",
"i": "",
"o": "",
"a": true
},
{
"s": "Retaining Wall",
"d": "Retaining wall is leaning away from the fill side.",
"u": "",
"i": "",
"o": "M",
"a": false
},
{
"s": "Retaining Wall",
"d": "Retaining wall is partially or completely collapsed.",
"u": "",
"i": "",
"o": "M",
"a": false
},
{
"s": "Roof Assembly",
"d": "Restricted flow of water from a roof drain, gutter, or downspout.",
"u": "",
"i": "",
"o": "M",
"a": false
},
{
"s": "Roof Assembly",
"d": "Gutter component is damaged, missing, or unfixed.",
"u": "",
"i": "",
"o": "M",
"a": false
},
{
"s": "Roof Assembly",
"d": "Roof surface has standing water.",
"u": "",
"i": "",
"o": "M",
"a": false
},
{
"s": "Roof Assembly",
"d": "Substrate is exposed.",
"u": "",
"i": "",
"o": "M",
"a": false
},
{
"s": "Roof Assembly",
"d": "Roof assembly has a hole.",
"u": "",
"i": "",
"o": "M",
"a": false
},
{
"s": "Roof Assembly",
"d": "Roof assembly is damaged.",
"u": "",
"i": "",
"o": "M",
"a": false
},
{
"s": "Sharp Edges",
"d": "A sharp edge that can result in a cut or puncture hazard is present.",
"u": "S",
"i": "S",
"o": "S",
"a": false
},
{
"s": "Sidewalk, Walkway, Ramp",
"d": "Sidewalk, walkway, or ramp is blocked or impassable.",
"u": "",
"i": "",
"o": "M",
"a": false
},
{
"s": "Sidewalk, Walkway, Ramp",
"d": "Sidewalk, walkway, or ramp is not functionally adequate.",
"u": "",
"i": "",
"o": "M",
"a": false
},
{
"s": "Sink",
"d": "Sink or sink component is damaged or missing and the sink is not functionally adequate.",
"u": "M",
"i": "L",
"o": "",
"a": false
},
{
"s": "Sink",
"d": "Water is directed outside of the basin.",
"u": "L",
"i": "L",
"o": "",
"a": false
},
{
"s": "Sink",
"d": "Sink is not draining.",
"u": "M",
"i": "M",
"o": "",
"a": false
},
{
"s": "Sink",
"d": "Sink is improperly installed, pulling away from the wall, leaning, or there are gaps between the sink and wall.",
"u": "M",
"i": "M",
"o": "",
"a": false
},
{
"s": "Sink",
"d": "Sink component is damaged or missing and the sink is functionally adequate.",
"u": "L",
"i": "L",
"o": "",
"a": false
},
{
"s": "Sink",
"d": "Cannot activate or deactivate hot and cold water.",
"u": "M",
"i": "M",
"o": "",
"a": true
},
{
"s": "Sink",
"d": "Sink is missing or not installed within the primary kitchen.",
"u": "M",
"i": "",
"o": "",
"a": true
},
{
"s": "Site Drainage",
"d": "Water runoff is unable to flow through the site drainage system.",
"u": "",
"i": "",
"o": "L",
"a": false
},
{
"s": "Site Drainage",
"d": "Erosion is present.",
"u": "",
"i": "",
"o": "L",
"a": false
},
{
"s": "Site Drainage",
"d": "Grate is not secure or does not cover the site drainage system’s collection point.",
"u": "",
"i": "",
"o": "M",
"a": false
},
{
"s": "Smoke Alarm",
"d": "Smoke alarm is not installed where required.",
"u": "LT",
"i": "LT",
"o": "",
"a": true
},
{
"s": "Smoke Alarm",
"d": "Smoke alarm is obstructed.",
"u": "LT",
"i": "LT",
"o": "",
"a": false
},
{
"s": "Smoke Alarm",
"d": "Smoke alarm does not produce an audio or visual alarm when tested.",
"u": "LT",
"i": "LT",
"o": "",
"a": false
},
{
"s": "Sprinkler Assembly",
"d": "Sprinkler head assembly is encased or obstructed by an item or object that is within 18 inches of the sprinkler head.",
"u": "LT",
"i": "LT",
"o": "LT",
"a": false
},
{
"s": "Sprinkler Assembly",
"d": "Sprinkler assembly component is damaged, inoperable, or missing and it is detrimental to performance.",
"u": "LT",
"i": "LT",
"o": "",
"a": false
},
{
"s": "Sprinkler Assembly",
"d": "Sprinkler assembly has evidence of corrosion.",
"u": "LT",
"i": "LT",
"o": "LT",
"a": false
},
{
"s": "Sprinkler Assembly",
"d": "Sprinkler assembly has evidence of foreign material that is detrimental to performance.",
"u": "LT",
"i": "LT",
"o": "LT",
"a": false
},
{
"s": "Steps and Stairs",
"d": "Tread is missing or damaged.",
"u": "M",
"i": "M",
"o": "M",
"a": false
},
{
"s": "Steps and Stairs",
"d": "Stringer is damaged.",
"u": "M",
"i": "M",
"o": "M",
"a": false
},
{
"s": "Steps and Stairs",
"d": "Step or stair is not functionally adequate.",
"u": "",
"i": "",
"o": "M",
"a": false
},
{
"s": "Structural System",
"d": "Structural system exhibits signs of serious failure.",
"u": "LT",
"i": "LT",
"o": "LT",
"a": false
},
{
"s": "Toilet",
"d": "Only 1 toilet was installed, and it is missing.",
"u": "LT",
"i": "M",
"o": "",
"a": false
},
{
"s": "Toilet",
"d": "A toilet is missing and at least 1 toilet is installed elsewhere that is operational.",
"u": "M",
"i": "M",
"o": "",
"a": false
},
{
"s": "Toilet",
"d": "Only 1 toilet was installed, and it is damaged or inoperable.",
"u": "S",
"i": "M",
"o": "",
"a": false
},
{
"s": "Toilet",
"d": "A toilet is damaged or inoperable and at least 1 toilet is installed elsewhere that is operational.",
"u": "M",
"i": "M",
"o": "",
"a": false
},
{
"s": "Toilet",
"d": "Toilet component is damaged, inoperable, or missing such that it may limit the resident’s ability to safely discharge human waste.",
"u": "M",
"i": "M",
"o": "",
"a": false
},
{
"s": "Toilet",
"d": "Toilet is not secured at the base.",
"u": "M",
"i": "M",
"o": "",
"a": false
},
{
"s": "Toilet",
"d": "Toilet component is damaged, inoperable, or missing and it does not limit the resident’s ability to discharge human waste.",
"u": "L",
"i": "L",
"o": "",
"a": false
},
{
"s": "Toilet",
"d": "Toilet cannot be used in private.",
"u": "M",
"i": "M",
"o": "",
"a": true
},
{
"s": "Trash Chute",
"d": "Chute door does not open or self-close and latch.",
"u": "",
"i": "M",
"o": "",
"a": false
},
{
"s": "Trash Chute",
"d": "Chute is clogged.",
"u": "",
"i": "M",
"o": "",
"a": false
},
{
"s": "Trip Hazard",
"d": "Trip hazard on walking surface.",
"u": "M",
"i": "M",
"o": "M",
"a": false
},
{
"s": "Ventilation",
"d": "Exhaust system does not respond to the control switch.",
"u": "M",
"i": "M",
"o": "",
"a": false
},
{
"s": "Ventilation",
"d": "Exhaust system has restricted airflow.",
"u": "M",
"i": "M",
"o": "",
"a": false
},
{
"s": "Ventilation",
"d": "Exhaust system component is damaged or missing.",
"u": "M",
"i": "M",
"o": "",
"a": false
},
{
"s": "Ventilation",
"d": "Bathroom does not have proper ventilation or dehumidification.",
"u": "M",
"i": "M",
"o": "",
"a": false
},
{
"s": "Wall - Exterior",
"d": "Exterior wall covering has missing sections of at least 1 square foot per wall.",
"u": "",
"i": "",
"o": "M",
"a": false
},
{
"s": "Wall - Exterior",
"d": "Exterior wall has peeling paint of 10 square feet or more.",
"u": "",
"i": "",
"o": "M",
"a": false
},
{
"s": "Wall - Exterior",
"d": "Exterior wall component(s) is not functionally adequate.",
"u": "",
"i": "",
"o": "M",
"a": false
},
{
"s": "Wall - Interior",
"d": "Interior wall has a loose or detached surface covering.",
"u": "M",
"i": "M",
"o": "",
"a": false
},
{
"s": "Wall - Interior",
"d": "Interior wall component(s) is not functionally adequate.",
"u": "M",
"i": "M",
"o": "",
"a": false
},
{
"s": "Wall - Interior",
"d": "Interior wall has a hole that is greater than 2 inches in diameter or there is an accumulation of holes that are cumulatively greater than 6 inches by 6 inches.",
"u": "M",
"i": "M",
"o": "",
"a": false
},
{
"s": "Water Heater",
"d": "Temperature pressure relief (TPR) valve has an active leak or is obstructed or relief valve discharge piping is damaged, capped, has an upward slope, or is constructed of unsuitable material.",
"u": "S",
"i": "S",
"o": "S",
"a": false
},
{
"s": "Water Heater",
"d": "No hot water.",
"u": "S",
"i": "L",
"o": "",
"a": false
},
{
"s": "Water Heater",
"d": "The relief valve discharge piping is missing or terminates greater than 6 inches or less than 2 inches from waste receptor flood-level.",
"u": "M",
"i": "M",
"o": "M",
"a": false
},
{
"s": "Water Heater",
"d": "Chimney or flue piping is blocked, misaligned, or missing.",
"u": "LT",
"i": "LT",
"o": "LT",
"a": false
},
{
"s": "Water Heater",
"d": "Gas shutoff valve is damaged, missing, or not installed.",
"u": "LT",
"i": "LT",
"o": "LT",
"a": false
},
{
"s": "Window",
"d": "Window will not open or stay open.",
"u": "M",
"i": "L",
"o": "",
"a": false
},
{
"s": "Window",
"d": "Window cannot be secured.",
"u": "M",
"i": "L",
"o": "",
"a": false
},
{
"s": "Window",
"d": "Window will not close.",
"u": "S",
"i": "M",
"o": "",
"a": false
},
{
"s": "Window",
"d": "Window component is damaged or missing and the window is not functionally adequate.",
"u": "M",
"i": "M",
"o": "",
"a": false
}
];
