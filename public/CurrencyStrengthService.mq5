#property service

input string InpApiUrl     = "https://currency-strength-realtime.vercel.app/api/strength";
input int    InpRefreshSec = 60;
input int    InpXOffset    = 20;
input int    InpYOffset    = 30;
input color  InpStrongClr  = clrLimeGreen;
input color  InpNeutralClr = clrGold;
input color  InpWeakClr    = clrTomato;
input color  InpTextClr    = clrWhite;

string g_curr[8] = {"AUD", "CAD", "CHF", "EUR", "GBP", "JPY", "NZD", "USD"};
double g_val[8];

void OnStart()
{
   for(int i = 0; i < 8; i++) g_val[i] = 0.0;

   while(!IsStopped())
   {
      FetchAndRender();
      for(int s = 0; s < MathMax(10, InpRefreshSec) && !IsStopped(); s++)
         Sleep(1000);
   }

   long chart_id = ChartFirst();
   while(chart_id >= 0)
   {
      ObjectsDeleteAll(chart_id, "CSM_SRV_");
      chart_id = ChartNext(chart_id);
   }
}

void FetchAndRender()
{
   char post[], res[];
   string hdr;
   int code = WebRequest("GET", InpApiUrl, "", "", 5000, post, 0, res, hdr);

   if(code != 200)
   {
      Print("CSM Service WebRequest failed. HTTP code: ", code, " | GetLastError: ", GetLastError());
      return;
   }

   string json = CharArrayToString(res, 0, WHOLE_ARRAY, CP_UTF8);
   ParseJson(json);

   long chart_id = ChartFirst();
   while(chart_id >= 0)
   {
      RenderOnChart(chart_id);
      ChartRedraw(chart_id);
      chart_id = ChartNext(chart_id);
   }
}

void ParseJson(const string json)
{
   for(int i = 0; i < 8; i++)
   {
      string key = "\"" + g_curr[i] + "\"";
      int kp = StringFind(json, key);
      if(kp < 0) continue;

      int cp = StringFind(json, ":", kp + StringLen(key));
      if(cp < 0) continue;

      int idx = cp + 1;
      while(idx < StringLen(json))
      {
         ushort ch = StringGetCharacter(json, idx);
         if((ch >= '0' && ch <= '9') || ch == '.' || ch == '-') break;
         idx++;
      }

      string num = "";
      while(idx < StringLen(json))
      {
         ushort ch = StringGetCharacter(json, idx);
         if((ch >= '0' && ch <= '9') || ch == '.' || ch == '-')
            num += ShortToString(ch);
         else
            break;
         idx++;
      }

      if(StringLen(num) > 0)
         g_val[i] = StringToDouble(num);
   }
}

color GetClr(double v)
{
   if(v >= 70.0) return InpStrongClr;
   if(v <= 30.0) return InpWeakClr;
   return InpNeutralClr;
}

string MakeBar(double v)
{
   int n = (int)MathRound((MathMax(0.0, MathMin(100.0, v)) / 100.0) * 10.0);
   string s = "";
   for(int b = 0; b < 10; b++) s += (b < n) ? "|" : ".";
   return s;
}

void PutLabel(long cid, const string name, const string txt, int x, int y, color clr, int sz)
{
   if(ObjectFind(cid, name) < 0)
      ObjectCreate(cid, name, OBJ_LABEL, 0, 0, 0);

   ObjectSetInteger(cid, name, OBJPROP_CORNER, CORNER_LEFT_UPPER);
   ObjectSetInteger(cid, name, OBJPROP_XDISTANCE, x);
   ObjectSetInteger(cid, name, OBJPROP_YDISTANCE, y);
   ObjectSetString(cid, name, OBJPROP_TEXT, txt);
   ObjectSetInteger(cid, name, OBJPROP_COLOR, clr);
   ObjectSetInteger(cid, name, OBJPROP_FONTSIZE, sz);
   ObjectSetString(cid, name, OBJPROP_FONT, "Consolas");
}

void RenderOnChart(long cid)
{
   PutLabel(cid, "CSM_SRV_T1", "Live Currency Strength (0-100)", InpXOffset, InpYOffset, InpTextClr, 10);
   PutLabel(cid, "CSM_SRV_T2", "currencystrengthsmeters.com", InpXOffset, InpYOffset + 18, clrDodgerBlue, 9);

   int y0 = InpYOffset + 42;
   for(int i = 0; i < 8; i++)
   {
      string row = StringFormat("%-3s  [%s]  %5.1f", g_curr[i], MakeBar(g_val[i]), g_val[i]);
      PutLabel(cid, "CSM_SRV_" + g_curr[i], row, InpXOffset, y0 + (i * 18), GetClr(g_val[i]), 10);
   }
}