// References to field elements
var fromNumber = document.getElementById('fromNumber');
var toNumber = document.getElementById('toNumber');
var dialBtn = document.getElementById('dial');
var exotelResultsValue = document.getElementById('exotelResultsValue');

var apikey = getPluginParameter("apiKey"); 
var pfromNumber = getPluginParameter('fromNumber');
var ptoNumber = getPluginParameter('toNumber');
var callerid = getPluginParameter('callerid');
var retryCount = getPluginParameter('retryCount');  
var callback = getPluginParameter('callbackurl');
var displaynumber = getPluginParameter('displaynumber');

fromNumber.innerHTML = pfromNumber;
toNumber.innerHTML = ptoNumber;
if (displaynumber == "0"){
	toNumber.innerHTML = '**********';
}

// Define the dial function
dialBtn.onclick = function () {
    dialBtn.disabled = true; 
    dialBtn.textContent = 'Dialed';
    dialBtn.style.backgroundColor = '#d3d3d3';
    dialBtn.style.cursor = 'not-allowed';
    getSite();
}

function resetButton() { 
    dialBtn.disabled = false;
    dialBtn.textContent = 'Dial';
    dialBtn.style.backgroundColor = '';
    dialBtn.style.cursor = '';
}

function makeHttpObject() {
    try { return new XMLHttpRequest(); }
    catch (error) { }
    try { return new ActiveXObject("Msxml2.XMLHTTP"); }
    catch (error) { }
    try { return new ActiveXObject("Microsoft.XMLHTTP"); }
    catch (error) { }

    throw new Error("Could not create HTTP request object.");
}

function getSite() {
    var request = makeHttpObject();
    var sresponse;

    if (!isValidNumber(pfromNumber)) {
        sresponse = "Error: FromNumber must be a 10-digit number or 12-digit starting with '91'.";
        exotelResultsValue.value = sresponse;
        setAnswer(sresponse);
        resetButton();
        return;
    }

    if (!isValidNumber(ptoNumber)) {
        sresponse = "Error: ToNumber must be a 10-digit number or 12-digit starting with '91'.";
        exotelResultsValue.value = sresponse;
        setAnswer(sresponse);
        resetButton();
        return;
    }

    let finalFromNumber = normalizeNumber(pfromNumber);
    let finalToNumber = normalizeNumber(ptoNumber);


    request.onreadystatechange = function () {
        if (request.readyState === 4) {
            sresponse = request.responseText;

            let existingResponse;
            try {
                existingResponse = JSON.parse(fieldProperties.CURRENT_ANSWER);
                if (!existingResponse || !Array.isArray(existingResponse.plugin_response)) {
                    existingResponse = { plugin_response: [] };
                }
            } catch (e) {
                existingResponse = { plugin_response: [] };
            }

            try {
                const newResponse = JSON.parse(sresponse);
                existingResponse.plugin_response.push(newResponse);
            } catch (e) {
                existingResponse.plugin_response.push({ ParseError: sresponse });
            }

            const updatedResponse = JSON.stringify(existingResponse);       // compact version for saving
            const prettyResponse = JSON.stringify(existingResponse, null, 2); // formatted version for UI

            exotelResultsValue.value = prettyResponse; 
            setAnswer(updatedResponse);                
        }
    };

    request.onerror = function () {
        exotelResultsValue.value = "Request failed due to a network error.";
        resetButton();
    };
    
    var params = new FormData();
    params.append("method", "dial.click2call");
    params.append("format", "JSON");
    params.append("caller", finalFromNumber);
    params.append("receiver", finalToNumber);
    params.append("return", "1");

    if (callerid) params.append("caller_id", callerid); 
    if (retryCount) params.append("retry", retryCount);
    if (callback) params.append("callback", encodeURIComponent(callback));

    var urlstring = "https://api-voice.kaleyra.com/v1/";
    request.open('POST', urlstring, true);

    request.setRequestHeader("x-api-key", apikey);  

    request.send(params);  

}

function isValidNumber(number) {
    if (number.length === 10) {
        return true;
    } else if (number.length === 12 && number.startsWith("91")) {
        return true;
    }
    return false;
}

function normalizeNumber(number) {
    if (number.length === 12 && number.startsWith("91")) {
        return number.substring(2); 
    }
    return number; 
}
