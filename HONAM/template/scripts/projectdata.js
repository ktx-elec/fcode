// Publish project specific data
(function() {
rh = window.rh;
model = rh.model;

rh.consts('DEFAULT_TOPIC', encodeURI("#First_Topic.htm".substring(1)));
rh.consts('START_FILEPATH', encodeURI('index.htm'));
rh.consts('HELP_ID', '9A0393AC-23EE-40B9-895D-9E67A5EDEE26' || 'preview');
rh.consts('LNG_STOP_WORDS', ["ADOBE"]);
rh.consts('LNG_SUBSTR_SEARCH', 1);

model.publish(rh.consts('KEY_DIR'), "ltr");
model.publish(rh.consts('KEY_LNG'), { "SearchResultsPerScreen" : "Search results per page", "Reset" : "Reset", "SyncToc" : "SyncToc", "HomeButton" : "Home", "WebSearchButton" : "WebSearch", "GlossaryFilterTerms" : "Filter Terms", "HighlightSearchResults" : "Highlight Search Results", "ApplyTip" : "Apply", "WebSearch" : "WebSearch", "Show" : "Show", "ShowAll" : "All", "EnableAndSearch" : "Display results with all search words", "Next" : "Next", "PreviousLabel" : "Previous", "NoScriptErrorMsg" : "Enable JavaScript support in the browser to view this page.", "Print" : "Print", "Contents" : "Contents", "Search" : "-Search-", "Hide" : "Hide", "Canceled" : "Canceled", "ShowHide" : "Show/Hide", "Loading" : "Loading...", "EndOfResults" : "End of search results.", "Logo" : "Logo", "ContentFilterChanged" : "Content filter is changed, search again", "SidebarToggleTip" : "Expand/Collapse", "Logo/Author" : "Powered By", "JS_alert_LoadXmlFailed" : "Failed to load XML file", "Searching" : "Searching...", "SearchTitle" : "Search", "Disabled Next" : ">>", "JS_alert_InitDatabaseFailed" : "Failed to initialize database", "Cancel" : "Cancel", "UnknownError" : "Unknown error", "ResultsFoundText" : "%1 result(s) found for %2", "Index" : "Index", "Seperate" : "|", "SearchPageTitle" : "Search Results", "TopicsNotFound" : "No results found", "Glossary" : "Glossary", "Filter" : "Filter", "NextLabel" : "Next", "TableOfContents" : "Table of Contents", "HideAll" : "Hide All", "Disabled Prev" : "<<", "SearchOptions" : "Search Options", "Back" : "Back", "Prev" : "Previous", "OpenLinkInNewTab" : "Open in new tab", "JS_alert_InvalidExpression_1" : "The search string you typed is not valid.", "IndexFilterKewords" : "Filter Keywords", "IeCompatibilityErrorMsg" : "This page cannot be viewed in Internet Explorer 8 or earlier version.", "NavTip" : "Menu", "ToTopTip" : "Go to top" });
})();