function main(config) {
  config["proxy-groups"] = [];
  config["rules"] = [];
  config["rule-providers"] = {};

  let 十分之一 = [];
  let 百分之一 = [];
  let 排除香港 = [];
  let 排除日本 = [];
  let 代理组 = [];

  let proxies = [];

  for (let proxy of config["proxies"]) {
    const name = proxy.name;

    if (/台湾|Taiwan/i.test(name) || /tw/i.test(proxy.server)) {
      continue;
    }

    代理组.push(name);

    if (name.includes("0.1")) {
      十分之一.push(name);
    }

    if (name.includes("0.01")) {
      百分之一.push(name);
    }
    if (!/香港|hong\s*kong/i.test(name)) {
      排除香港.push(name);
    }

    if (!/日本|japan|Tokyo/i.test(name)) {
      排除日本.push(name);
    }
    proxies.push(proxy);
  }

  config["proxies"] = proxies;

  const proxy_name = "默认代理";
  const base_url = "https://raw.githubusercontent.com/cz-97/proxy/main/";
  const icon_url = `${base_url}icons/`;
  const rule_url = `${base_url}rules/`;
  const multiply_select = [
    "自动选择",
    ...(百分之一.length > 0 ? ["0.01倍率"] : []),
    ...(十分之一.length > 0 ? ["0.1倍率"] : []),
    proxy_name,
    "DIRECT",
  ];
  config["proxy-groups"] = [
    {
      name: proxy_name,
      type: "select",
      proxies: [
        "自动选择",
        ...(十分之一.length > 0 ? ["0.1倍率"] : []),
        ...(百分之一.length > 0 ? ["0.01倍率"] : []),
        ...代理组,
        "DIRECT",
      ],
      icon: `${icon_url}default.svg`,
    },
    {
      name: "自动选择",
      type: "url-test",
      proxies: 代理组,
      icon: `${icon_url}auto.svg`,
      url: "http://www.gstatic.com/generate_204",
      interval: 1800,
      tolerance: 20,
    },
    {
      name: "漏网之鱼",
      type: "select",
      proxies: ["DIRECT", proxy_name],
      icon: `${icon_url}fish.svg`,
    },
    {
      name: "在线播放",
      type: "select",
      proxies: multiply_select,
      icon: `${icon_url}online.svg`,
    },
    {
      name: "下载",
      type: "select",
      proxies: multiply_select,
      icon: `${icon_url}download.svg`,
    },
    {
      name: "GitHub",
      type: "select",
      proxies: multiply_select,
      icon: `${icon_url}github.svg`,
    },
    {
      name: "纸飞机",
      type: "select",
      proxies: multiply_select,
      icon: `${icon_url}telegram.svg`,
    },
    {
      name: "anime1",
      type: "select",
      proxies: ["DIRECT", proxy_name],
      icon: `${icon_url}anime1.svg`,
    },
    ...(十分之一.length > 0
      ? [
          {
            name: "0.1倍率",
            type: "url-test",
            proxies: 十分之一,
            icon: `${icon_url}0.1.svg`,
            url: "http://www.gstatic.com/generate_204",
            interval: 1800,
            tolerance: 20,
          },
        ]
      : []),
    {
      name: "排除🇭🇰",
      type: "url-test",
      proxies: 排除香港,
      icon: `${icon_url}disable.svg`,
      url: "http://www.gstatic.com/generate_204",
      interval: 300,
    },
    {
      name: "排除🇯🇵",
      type: "url-test",
      proxies: 排除日本,
      icon: `${icon_url}disable.svg`,
      url: "http://www.gstatic.com/generate_204",
      interval: 1800,
      tolerance: 20,
    },
    ...(百分之一.length > 0
      ? [
          {
            name: "0.01倍率",
            type: "url-test",
            proxies: 百分之一,
            icon: `${icon_url}0.01.svg`,
            url: "http://www.gstatic.com/generate_204",
            interval: 1800,
            tolerance: 20,
          },
        ]
      : []),
  ];
  config["rule-providers"] = {
    no_hk: {
      behavior: "classical",
      type: "http",
      url: `${rule_url}no_hk.txt`,
      format: "text",
      interval: 86400,
      path: "./no_hk.txt",
    },
    no_jp: {
      behavior: "classical",
      type: "http",
      url: `${rule_url}no_jp.txt`,
      format: "text",
      interval: 86400,
      path: "./no_jp.txt",
    },
    在线播放: {
      behavior: "classical",
      type: "http",
      url: `${rule_url}online.txt`,
      format: "text",
      interval: 86400,
      path: "./在线.txt",
    },
    下载: {
      behavior: "classical",
      type: "http",
      url: `${rule_url}download.txt`,
      format: "text",
      interval: 86400,
      path: "./下载.txt",
    },
    预代理: {
      behavior: "classical",
      type: "http",
      url: `${rule_url}pre_proxy.txt`,
      format: "text",
      interval: 86400,
      path: "./预代理.txt",
    },
    我的代理: {
      behavior: "classical",
      type: "http",
      url: `${rule_url}proxy.txt`,
      format: "text",
      interval: 86400,
      path: "./我的代理.txt",
    },
    我的直连: {
      behavior: "classical",
      type: "http",
      url: `${rule_url}direct.txt`,
      format: "text",
      interval: 86400,
      path: "./我的直连.txt",
    },
    GitHub: {
      behavior: "classical",
      type: "http",
      url: `${rule_url}github.txt`,
      format: "text",
      interval: 86400,
      path: "./github.txt",
    },
    非中国顶域: {
      type: "http",
      behavior: "domain",
      url: "https://raw.githubusercontent.com/Loyalsoldier/clash-rules/release/tld-not-cn.txt",
      path: "./ruleset/非中国顶域.yaml",
      interval: 86400,
    },

    纸飞机: {
      type: "http",
      behavior: "classical",
      url: "https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/Telegram/Telegram.yaml",
      path: "./ruleset/纸飞机.yaml",
      interval: 86400,
    },

    远程直连: {
      type: "http",
      behavior: "domain",
      url: "https://raw.githubusercontent.com/Loyalsoldier/clash-rules/release/direct.txt",
      path: "./ruleset/远程直连.yaml",
      interval: 86400,
    },

    大陆IP: {
      type: "http",
      behavior: "ipcidr",
      url: "https://raw.githubusercontent.com/Loyalsoldier/clash-rules/release/cncidr.txt",
      path: "./ruleset/大陆IP.yaml",
      interval: 86400,
    },

    私有域: {
      type: "http",
      behavior: "domain",
      url: "https://raw.githubusercontent.com/Loyalsoldier/clash-rules/release/private.txt",
      path: "./ruleset/私有域.yaml",
      interval: 86400,
    },

    局域网IP及保留IP: {
      type: "http",
      behavior: "ipcidr",
      url: "https://raw.githubusercontent.com/Loyalsoldier/clash-rules/release/lancidr.txt",
      path: "./ruleset/局域网IP及保留IP.yaml",
      interval: 86400,
    },

    远程代理: {
      type: "http",
      behavior: "domain",
      url: "https://raw.githubusercontent.com/Loyalsoldier/clash-rules/release/proxy.txt",
      path: "./ruleset/远程代理.yaml",
      interval: 86400,
    },
  };

  config["rules"] = [
    "DOMAIN-KEYWORD,vdownload,anime1",
    `RULE-SET,预代理,${proxy_name}`,
    "RULE-SET,远程直连,DIRECT",
    "RULE-SET,私有域,DIRECT",
    "RULE-SET,大陆IP,DIRECT",
    "RULE-SET,局域网IP及保留IP,DIRECT",
    "GEOIP,LAN,DIRECT",
    "GEOIP,CN,DIRECT",
    "RULE-SET,我的直连,DIRECT",
    "RULE-SET,下载,下载",
    "RULE-SET,GitHub,GitHub",
    `RULE-SET,纸飞机,纸飞机`,
    "RULE-SET,no_hk,排除🇭🇰",
    "RULE-SET,no_jp,排除🇯🇵",
    "RULE-SET,在线播放,在线播放",
    `RULE-SET,我的代理,${proxy_name}`,
    `RULE-SET,远程代理,${proxy_name}`,
    `RULE-SET,非中国顶域,${proxy_name}`,
    "MATCH,漏网之鱼",
  ];

  return config;
}
